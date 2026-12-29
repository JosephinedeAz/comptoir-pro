export interface SecteurData {
  id: string;
  label: string;
  categories: string[];
}

export const secteurs: SecteurData[] = [
  {
    id: 'hotellerie',
    label: 'Hôtellerie',
    categories: ['Petit-déjeuner & buffet', 'Chambre & accueil', 'Arts de la table', 'Hygiène & entretien', 'Linge & textile'],
  },
  {
    id: 'restauration',
    label: 'Restauration',
    categories: ['Cuisson', 'Préparation', 'Arts de la table', 'Hygiène & entretien', 'Vente à emporter'],
  },
  {
    id: 'traiteur',
    label: 'Traiteur & évènementiel',
    categories: ['Buffet & présentation', 'Emballages traiteur', 'Vaisselle jetable', 'Nappage & décoration', 'Matériel de service'],
  },
  {
    id: 'bar',
    label: 'Bar & Cafés',
    categories: ['Verrerie', 'Machines à café', 'Accessoires bar', 'Hygiène & entretien', 'Emballages take-away'],
  },
];
