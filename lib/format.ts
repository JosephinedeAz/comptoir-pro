const fr = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function prixLot(n: number): string {
  return `${fr.format(n)} € HT / lot`;
}

export function prixUnitaire(n: number): string {
  return `${fr.format(n)} € HT / u.`;
}

export function montant(n: number): string {
  return `${fr.format(n)} €`;
}
