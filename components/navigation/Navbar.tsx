'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ChampRecherche from '../saisie/ChampRecherche';
import Bouton from '../boutons/Bouton';
import BoutonPanier from './BoutonPanier';
import CompteClient from './CompteClient';
import MenuSecteurs from './MenuSecteurs';

type MenuOuvert = 'secteurs' | 'categories' | 'services' | null;

interface Props {
  profil: 'visiteur' | 'client';
  nbArticles?: number;
  etablissement?: string;
  onSeConnecter?: () => void;
}

const categoriesGauche = ['Vaisselle', 'Petit matériel', 'Hygiène', 'Emballages'];
const categoriesDroite = ['Assiettes', 'Verres & carafes', 'Couverts', 'Tasses & mugs', 'Plats de service'];

function MenuCategories() {
  const [sectionActive, setSectionActive] = useState('Vaisselle');
  return (
    <div className="w-[720px] h-[340px] flex overflow-hidden">
      <div className="w-[320px] shrink-0 bg-creme-200 p-6 flex flex-col gap-6">
        {categoriesGauche.map(cat => (
          <button
            key={cat}
            type="button"
            onMouseEnter={() => setSectionActive(cat)}
            className={['text-nav text-encre text-left hover:text-vert-500 transition-colors duration-200', sectionActive === cat ? 'underline font-medium' : ''].join(' ')}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="flex-1 bg-creme-100 p-6 flex flex-col gap-3">
        <h3 className="text-titre-03 font-semibold text-encre">{sectionActive}</h3>
        {categoriesDroite.map(lien => (
          <Link key={lien} href={`/catalogue/${sectionActive.toLowerCase()}/${lien.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            className="text-nav text-encre hover:text-vert-500 hover:underline transition-colors duration-200">
            {lien}
          </Link>
        ))}
      </div>
    </div>
  );
}

function MenuServices() {
  return (
    <div className="w-[720px] h-[340px] flex overflow-hidden">
      <div className="w-[320px] shrink-0 bg-creme-200 p-6 flex flex-col gap-6">
        {['Rubrique 1', 'Rubrique 2', 'Rubrique 3', 'Rubrique 4'].map(r => (
          <span key={r} className="text-nav text-encre">{r}</span>
        ))}
      </div>
      <div className="flex-1 bg-creme-100 p-6 flex flex-col gap-3">
        {['Lien 1', 'Lien 2', 'Lien 3', 'Lien 4', 'Lien 5'].map(l => (
          <Link key={l} href="#" className="text-nav text-encre hover:text-vert-500 hover:underline transition-colors duration-200">{l}</Link>
        ))}
      </div>
    </div>
  );
}

export default function Navbar({ profil, nbArticles = 0, etablissement = 'Le Bistrot des Halles', onSeConnecter }: Props) {
  const [menuOuvert, setMenuOuvert] = useState<MenuOuvert>(null);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setMenuOuvert(null);
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOuvert(null);
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  function toggle(menu: MenuOuvert) {
    setMenuOuvert(prev => (prev === menu ? null : menu));
  }

  const entrees = profil === 'visiteur'
    ? [
        { id: 'secteurs' as const, label: 'Secteurs' },
        { id: 'categories' as const, label: 'Catégories' },
        { id: 'services' as const, label: 'Nos services' },
      ]
    : [
        { id: 'secteurs' as const, label: 'Secteurs' },
        { id: 'categories' as const, label: 'Catégories' },
        { id: null as unknown as MenuOuvert, label: 'Mon catalogue', href: '/mon-catalogue' },
        { id: null as unknown as MenuOuvert, label: 'Commander à nouveau', href: '/espace' },
      ];

  return (
    <div ref={ref} className="w-[1312px] mx-auto">
      <nav
        className={[
          'bg-creme-100 rounded-bloc px-6 transition-all duration-200',
          menuOuvert ? 'pt-[14px] pb-6' : 'py-[14px]',
        ].join(' ')}
        aria-label="Navigation principale"
      >
        {/* Barre principale */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link href={profil === 'client' ? '/espace' : '/'} className="text-[24px] font-semibold text-encre shrink-0 hover:opacity-80 transition-opacity duration-200">
            COMPTOIR PRO
          </Link>

          {/* Entrées */}
          <div className={['flex items-center', profil === 'client' ? 'gap-4' : 'gap-8'].join(' ')}>
            {entrees.map(e => {
              if ('href' in e && e.href) {
                const actif = pathname === e.href;
                return (
                  <Link key={e.label} href={e.href}
                    aria-current={actif ? 'page' : undefined}
                    className={['px-2 py-1 rounded-carte text-nav text-encre hover:underline transition-colors duration-200', actif ? 'underline' : ''].filter(Boolean).join(' ')}>
                    {e.label}
                  </Link>
                );
              }
              return (
                <button
                  key={e.label}
                  type="button"
                  onClick={() => toggle(e.id as MenuOuvert)}
                  aria-expanded={menuOuvert === e.id}
                  className={[
                    'px-2 py-1 rounded-carte text-nav text-encre transition-colors duration-200 hover:underline',
                    menuOuvert === e.id ? 'underline' : '',
                  ].join(' ')}
                >
                  {e.label}
                </button>
              );
            })}
          </div>

          {/* Recherche */}
          <ChampRecherche className="flex-1" />

          {/* Actions */}
          <div className="flex items-center gap-5 shrink-0">
            {profil === 'visiteur' ? (
              <>
                <Bouton variante="03" onClick={onSeConnecter}>Se connecter</Bouton>
                <Bouton variante="cta" href="/creer-un-compte">Créer un compte</Bouton>
                <BoutonPanier nb={nbArticles} />
              </>
            ) : (
              <>
                <CompteClient etablissement={etablissement} />
                <BoutonPanier nb={nbArticles} />
              </>
            )}
          </div>
        </div>

        {/* Menu ouvert */}
        {menuOuvert && (
          <div className="mt-4">
            {menuOuvert === 'secteurs' && <MenuSecteurs />}
            {menuOuvert === 'categories' && <MenuCategories />}
            {menuOuvert === 'services' && <MenuServices />}
          </div>
        )}
      </nav>
    </div>
  );
}
