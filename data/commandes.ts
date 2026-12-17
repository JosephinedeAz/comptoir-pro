export interface LigneCommande {
  produitId: string;
  quantite: number;
}

export interface Commande {
  id: string;
  date: string;
  lignes: LigneCommande[];
  montantHT?: number;
  statut?: 'confirmee' | 'livree';
}

export const derniereCommande: Commande = {
  id: 'CP-2026-00117',
  date: '14/12/2026',
  lignes: [
    { produitId: 'serviette-ouate', quantite: 5 },
    { produitId: 'film-etirable', quantite: 4 },
  ],
  montantHT: 423.60,
  statut: 'livree',
};

export const historiqueCommandes: Commande[] = [
  derniereCommande,
  {
    id: 'CP-2026-00102',
    date: '05/12/2026',
    lignes: [],
    montantHT: 612.30,
    statut: 'livree',
  },
];
