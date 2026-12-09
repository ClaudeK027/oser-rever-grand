import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

/**
 * ═══════════════════════════════════════════════════
 * AUTH — Système d'authentification minimal
 * ═══════════════════════════════════════════════════
 *
 * Gestion JWT + rôles pour l'espace admin ORG.
 *
 * Aucun secret dans le code (le dépôt est public) : tout vient des variables
 * d'environnement — Vercel → Settings → Environment Variables, ou .env.local :
 *   ADMIN_EMAIL          e-mail de connexion
 *   ADMIN_PASSWORD_HASH  empreinte bcrypt du mot de passe, jamais le mot de passe
 *                        (à générer avec : node scripts/hash-password.mjs)
 *   ADMIN_NAME           nom affiché (facultatif)
 *   AUTH_SECRET          clé de signature des sessions, 32 caractères minimum
 * S'il en manque une, l'admin reste fermé : aucune connexion n'est possible.
 */

/* ── Rôles disponibles ── */
export type UserRole = "super_admin" | "admin" | "editor" | "viewer";

export interface AdminUser {
  email: string;
  passwordHash: string;
  name: string;
  role: UserRole;
}

/* ── Utilisateur autorisé, lu dans l'environnement ── */
function adminConfigure(): AdminUser | null {
  const email = process.env.ADMIN_EMAIL?.trim();
  const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (!email || !passwordHash) return null;
  return {
    email,
    passwordHash,
    name: process.env.ADMIN_NAME?.trim() || "Admin",
    role: "super_admin",
  };
}

/* ── Clé de signature des sessions ── */
function cleSession(): Uint8Array | null {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

/** Vrai si l'admin a tout ce qu'il faut pour fonctionner. */
export function adminEstConfigure(): boolean {
  return adminConfigure() !== null && cleSession() !== null;
}

const TOKEN_EXPIRY = "24h";
export const COOKIE_NAME = "org-admin-token";

/* ── Vérifier les identifiants ── */
export async function verifyCredentials(
  email: string,
  password: string
): Promise<AdminUser | null> {
  const user = adminConfigure();
  if (!user || !cleSession()) return null;

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid || user.email.toLowerCase() !== email.trim().toLowerCase()) return null;

  return user;
}

/* ── Générer un token JWT ── */
export async function createToken(user: AdminUser): Promise<string> {
  const cle = cleSession();
  if (!cle) throw new Error("AUTH_SECRET manquant ou trop court");
  return new SignJWT({
    email: user.email,
    name: user.name,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(TOKEN_EXPIRY)
    .sign(cle);
}

/* ── Vérifier un token JWT ── */
export async function verifyToken(
  token: string
): Promise<{ email: string; name: string; role: UserRole } | null> {
  const cle = cleSession();
  if (!cle) return null;
  try {
    const { payload } = await jwtVerify(token, cle);
    return payload as { email: string; name: string; role: UserRole };
  } catch {
    return null;
  }
}
