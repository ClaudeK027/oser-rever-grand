/**
 * ═══════════════════════════════════════════════════
 * BILLETTERIE — interrupteur unique
 * ═══════════════════════════════════════════════════
 *
 * false (billetterie fermée) :
 * - les boutons « Réserver », « Prendre ma place », « Réserver mon pass »
 *   et « M'inscrire pour être informé » sont masqués ;
 * - la page /reservation renvoie vers l'accueil ;
 * - l'API /api/reservation refuse toute nouvelle inscription.
 *
 * Passer à true à l'ouverture de la billetterie 2027, après avoir mis à jour
 * la page de réservation (prix, numéros de paiement, textes).
 *
 * L'espace admin et les billets déjà émis (/billet/...) ne dépendent pas
 * de cet interrupteur.
 */
export const BILLETTERIE_OUVERTE = false;
