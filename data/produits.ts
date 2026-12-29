export interface Produit {
  id: string;
  ref: string;
  nom: string;
  categorie: string;
  sousCategorie: string;
  tailleLot: number;
  prixLot: number;
  stock: number;
  prixPublic?: number;
  image?: string;
  imageFiche?: string;
  caracteristiques?: string;
  dejaCommande: boolean;
  essentiel: boolean;
  consommable: boolean;
  rythmeAchat?: string;
}

export const produits: Produit[] = [
  {
    id: 'verre-a-pied-lyon',
    ref: 'CP-0142',
    nom: 'Verre à pied Lyon 25 cl',
    categorie: 'vaisselle',
    sousCategorie: 'verres-carafes',
    tailleLot: 24,
    prixLot: 86.40,
    stock: 120,
    prixPublic: 108.00,
    image: '/images/articles/pdt=verre-a-pied-lyon.png',
    imageFiche: '/images/articles/fiche=verre-a-pied-lyon.png',
    caracteristiques: 'Contenance 25 cl · Hauteur 19 cm · Verre trempé · Passe au lave-vaisselle professionnel',
    dejaCommande: true,
    essentiel: true,
    consommable: false,
  },
  {
    id: 'serviette-ouate',
    ref: 'CP-0871',
    nom: 'Serviette ouate 2 plis 40×40',
    categorie: 'hygiene',
    sousCategorie: 'consommables',
    tailleLot: 2000,
    prixLot: 42.00,
    stock: 60,
    image: '/images/articles/pdt=serviette-papier.png',
    dejaCommande: true,
    essentiel: true,
    consommable: true,
    rythmeAchat: 'toutes les 2 semaines',
  },
  {
    id: 'gobelet-bistrot',
    ref: 'CP-0156',
    nom: 'Gobelet Bistrot 22 cl',
    categorie: 'vaisselle',
    sousCategorie: 'verres-carafes',
    tailleLot: 48,
    prixLot: 45.60,
    stock: 64,
    image: '/images/articles/pdt=verre-bistrot.png',
    dejaCommande: true,
    essentiel: true,
    consommable: false,
    rythmeAchat: 'tous les mois',
  },
  {
    id: 'film-etirable',
    ref: 'CP-1203',
    nom: 'Film étirable 45 cm',
    categorie: 'emballages',
    sousCategorie: 'film-alimentaire',
    tailleLot: 6,
    prixLot: 53.40,
    stock: 3,
    image: '/images/articles/pdt=rouleau-film.png',
    dejaCommande: true,
    essentiel: true,
    consommable: true,
    rythmeAchat: 'toutes les 2 semaines',
  },
  {
    id: 'carafe-bistrot',
    ref: 'CP-0188',
    nom: 'Carafe Bistrot 1 L',
    categorie: 'vaisselle',
    sousCategorie: 'verres-carafes',
    tailleLot: 6,
    prixLot: 27.00,
    stock: 40,
    image: '/images/articles/pdt=carafe.png',
    dejaCommande: false,
    essentiel: true,
    consommable: false,
  },
  {
    id: 'assiette-plate-bistro',
    ref: 'CP-0311',
    nom: 'Assiette plate Bistro 27 cm',
    categorie: 'vaisselle',
    sousCategorie: 'assiettes',
    tailleLot: 12,
    prixLot: 28.80,
    stock: 54,
    image: undefined,
    dejaCommande: false,
    essentiel: true,
    consommable: false,
  },
  {
    id: 'bac-gastro-inox',
    ref: 'CP-0520',
    nom: 'Bac gastro inox GN 1/1',
    categorie: 'petit-materiel',
    sousCategorie: 'preparation',
    tailleLot: 2,
    prixLot: 37.00,
    stock: 22,
    image: '/images/articles/pdt=bac-inox.png',
    dejaCommande: false,
    essentiel: false,
    consommable: false,
  },
  {
    id: 'gant-nitrile-noir-m',
    ref: 'CP-0904',
    nom: 'Gant nitrile noir taille M',
    categorie: 'hygiene',
    sousCategorie: 'protection',
    tailleLot: 100,
    prixLot: 6.00,
    stock: 140,
    image: '/images/articles/pdt=gants.png',
    dejaCommande: false,
    essentiel: true,
    consommable: true,
  },
  {
    id: 'flute-elegance',
    ref: 'CP-0161',
    nom: 'Flûte Élégance 17 cl',
    categorie: 'vaisselle',
    sousCategorie: 'verres-carafes',
    tailleLot: 24,
    prixLot: 67.20,
    stock: 0,
    image: '/images/articles/pdt=flute.png',
    dejaCommande: false,
    essentiel: false,
    consommable: false,
  },
  {
    id: 'verre-tumbler',
    ref: 'CP-0149',
    nom: 'Verre tumbler 31 cl',
    categorie: 'vaisselle',
    sousCategorie: 'verres-carafes',
    tailleLot: 12,
    prixLot: 25.20,
    stock: 8,
    image: '/images/articles/pdt=verre-tumbler.png',
    dejaCommande: false,
    essentiel: false,
    consommable: false,
  },
  {
    id: 'pichet-verre',
    ref: 'CP-0190',
    nom: 'Pichet verre 50 cl',
    categorie: 'vaisselle',
    sousCategorie: 'verres-carafes',
    tailleLot: 12,
    prixLot: 38.40,
    stock: 30,
    image: '/images/articles/pdt=pichet.png',
    dejaCommande: false,
    essentiel: false,
    consommable: false,
  },
];

export function getProduitById(id: string): Produit | undefined {
  return produits.find(p => p.id === id);
}

export function getPrixUnitaire(p: Produit): number {
  return p.prixLot / p.tailleLot;
}

export function isStockLimite(p: Produit): boolean {
  return p.stock > 0 && p.stock <= 10;
}
