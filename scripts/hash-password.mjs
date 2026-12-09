// Calcule l'empreinte bcrypt d'un mot de passe admin, à coller dans la
// variable d'environnement ADMIN_PASSWORD_HASH (Vercel ou .env.local).
// Usage : node scripts/hash-password.mjs
// Dans un fichier .env, écrire chaque « $ » de l'empreinte sous la forme « \$ ».
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const motDePasse = await rl.question("Nouveau mot de passe admin : ");
rl.close();
if (motDePasse.length < 12) {
  console.error("Trop court : 12 caractères minimum.");
  process.exit(1);
}
console.log("\nADMIN_PASSWORD_HASH =", bcrypt.hashSync(motDePasse, 12));
