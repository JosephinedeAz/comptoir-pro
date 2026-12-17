export interface LigneCommande {
  produitId: string;
  quantite: number;
}

export interface Commande {
  id: string;
  date: string;
  lignes: LigneCommande[];
}

export const derniereCommande: Commande = {
  id: 'CP-2026-00117',
  date: '14/12/2026',
  lignes: [
    { produitId: 'serviette-ouate', quantite: 5 },
    { produitId: 'film-etirable', quantite: 4 },
  ],
};
