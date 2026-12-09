import { redirect } from "next/navigation";
import { BILLETTERIE_OUVERTE } from "@/lib/billetterie";

/**
 * Billetterie fermée → /reservation renvoie vers l'accueil
 * (voir src/lib/billetterie.ts).
 */
export default function ReservationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!BILLETTERIE_OUVERTE) redirect("/");
  return children;
}
