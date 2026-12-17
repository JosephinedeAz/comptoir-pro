'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Secteur {
  id: string;
  label: string;
  categories: string[];
}

const secteurs: Secteur[] = [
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

export default function MenuSecteurs() {
  const [actif, setActif] = useState<string>(secteurs[0].id);
  const secteurActif = secteurs.find(s => s.id === actif) ?? secteurs[0];

  return (
    <div className="w-[720px] h-[340px] flex overflow-hidden">
      {/* Colonne gauche */}
      <div className="w-[320px] shrink-0 bg-creme-200 p-6 flex flex-col gap-6">
        {secteurs.map(s => (
          <button
            key={s.id}
            type="button"
            onMouseEnter={() => setActif(s.id)}
            onClick={() => setActif(s.id)}
            aria-current={actif === s.id ? 'true' : undefined}
            className={[
              'flex items-center gap-2 text-nav text-encre text-left transition-colors duration-200',
              'hover:text-vert-500',
              actif === s.id ? 'underline font-medium' : '',
            ].join(' ')}
          >
            <span>{s.label}</span>
            {actif === s.id && (
              <span className="inline-flex items-center" aria-hidden="true">
                <span className="block w-8 h-[1.5px] bg-current" />
                <span className="block w-1.5 h-[1.5px] bg-current rotate-45 origin-right translate-y-[1px]" />
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Colonne droite */}
      <div className="flex-1 bg-creme-100 p-6 flex flex-col gap-3">
        <h3 className="text-titre-03 font-semibold text-encre">{secteurActif.label}</h3>
        {secteurActif.categories.map(cat => (
          <Link
            key={cat}
            href={`/catalogue/${secteurActif.id}/${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            className="text-nav text-encre hover:text-vert-500 hover:underline transition-colors duration-200"
          >
            {cat}
          </Link>
        ))}
        <Link
          href={`/catalogue/${secteurActif.id}`}
          className="text-label font-medium text-vert-500 underline mt-auto transition-colors duration-200 hover:text-vert-700"
        >
          Voir tout {secteurActif.label} →
        </Link>
      </div>
    </div>
  );
}
