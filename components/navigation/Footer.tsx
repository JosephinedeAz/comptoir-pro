'use client';

import Link from 'next/link';
import { useState } from 'react';
import FenetreChat from '../contact/FenetreChat';
import { useSession } from '@/lib/session';
import Conteneur from '@/components/Conteneur';

type LienItem = { label: string; href: string } | { label: string; action: 'chat' };

const colonnes: { titre: string | null; logo: string | null; description: string | null; liens: LienItem[] }[] = [
  {
    titre: null,
    logo: 'COMPTOIR PRO',
    description: 'Distributeur indépendant d\'équipement et de consommables CHR depuis 25 ans.',
    liens: [],
  },
  {
    titre: 'Secteurs',
    logo: null,
    description: null,
    liens: [
      { label: 'Restauration', href: '/catalogue/restauration' },
      { label: 'Hôtellerie', href: '/catalogue/hotellerie' },
      { label: 'Traiteur & Événementiel', href: '/catalogue/traiteur' },
      { label: 'Bar & Café', href: '/catalogue/bar' },
    ],
  },
  {
    titre: 'Catalogue',
    logo: null,
    description: null,
    liens: [
      { label: 'Vaisselle', href: '/catalogue/vaisselle' },
      { label: 'Petit matériel', href: '/catalogue/petit-materiel' },
      { label: 'Hygiène', href: '/catalogue/hygiene' },
      { label: 'Emballages', href: '/catalogue/emballages' },
    ],
  },
  {
    titre: 'Comptoir Pro',
    logo: null,
    description: null,
    liens: [
      { label: 'Nos services', href: '/services' },
      { label: 'Créer un compte', href: '#' },
      { label: 'Contact', action: 'chat' },
    ],
  },
  {
    titre: 'Aide',
    logo: null,
    description: null,
    liens: [
      { label: 'Livraison', href: '#' },
      { label: 'Conditions de vente', href: '#' },
      { label: 'Mentions légales', href: '#' },
    ],
  },
];

export default function Footer() {
  const [chatOuvert, setChatOuvert] = useState(false);
  const { connecte } = useSession();

  return (
    <>
      <footer className="w-full bg-encre py-14">
        <Conteneur><div className="grid grid-cols-5 gap-12">
          {colonnes.map((col, i) => (
            <div key={i} className="flex flex-col gap-3">
              {col.logo && (
                <span className="text-titre-03 font-semibold text-creme-100">{col.logo}</span>
              )}
              {col.description && (
                <p className="text-corps text-creme-200">{col.description}</p>
              )}
              {col.titre && (
                <span className="text-label font-medium text-creme-100">{col.titre}</span>
              )}
              {col.liens.map(lien => {
                if ('action' in lien) {
                  return (
                    <button
                      key={lien.label}
                      type="button"
                      onClick={() => setChatOuvert(true)}
                      className="text-corps text-creme-200 hover:text-creme-100 hover:underline transition-colors duration-200 text-left"
                    >
                      {lien.label}
                    </button>
                  );
                }
                return (
                  <Link
                    key={lien.label}
                    href={lien.href}
                    className="text-corps text-creme-200 hover:text-creme-100 hover:underline transition-colors duration-200"
                  >
                    {lien.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </div></Conteneur>
      </footer>

      {chatOuvert && (
        <FenetreChat connecte={connecte} onFermer={() => setChatOuvert(false)} />
      )}
    </>
  );
}
