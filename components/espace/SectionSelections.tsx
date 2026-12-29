'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { produits, getPrixUnitaire } from '@/data/produits';
import { usePanier } from '@/lib/panier';
import { useStock } from '@/lib/stock';
import CarteProduit from '@/components/cartes/CarteProduit';

const IDS_SELECTION = [
  'carafe-bistrot',
  'assiette-plate-bistro',
  'bac-gastro-inox',
  'gant-nitrile-noir-m',
  'verre-tumbler',
  'pichet-verre',
];

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8H13M10 5L13 8L10 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SectionSelections() {
  const { ajouter } = usePanier();
  const { stockDe } = useStock();
  const [ajoutesIds, setAjoutesIds] = useState<Set<string>>(new Set());
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const produitsSelection = IDS_SELECTION.map(id => produits.find(p => p.id === id)!);

  function handleAjouter(id: string, quantite: number) {
    ajouter(id, quantite);
    setAjoutesIds(prev => new Set(prev).add(id));
  }

  const updateStates = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 1);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateStates();
    el.addEventListener('scroll', updateStates, { passive: true });
    return () => el.removeEventListener('scroll', updateStates);
  }, [updateStates]);

  function scroll(dir: 'prev' | 'next') {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 24;
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  }

  return (
    <div className="bg-creme-100 rounded-bloc p-10 flex flex-col gap-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <h2 className="text-titre-03 font-semibold text-encre">Sélectionné pour la restauration</h2>
        <div className="flex items-center gap-4">
          <Link
            href="/catalogue/restauration"
            className="text-label font-medium text-vert-500 underline hover:text-vert-700 transition-colors duration-200"
          >
            Voir tout Restauration →
          </Link>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Produits précédents"
              disabled={atStart}
              onClick={() => scroll('prev')}
              className="w-10 h-10 rounded-full bg-vert-500 text-blanc flex items-center justify-center transition-opacity duration-200 disabled:opacity-30"
            >
              <ArrowIcon className="rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Produits suivants"
              disabled={atEnd}
              onClick={() => scroll('next')}
              className="w-10 h-10 rounded-full bg-vert-500 text-blanc flex items-center justify-center transition-opacity duration-200 disabled:opacity-30"
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {produitsSelection.map(p => (
          <div
            key={p.id}
            className="flex-none snap-start"
            style={{ width: 'calc(25% - 18px)' }}
          >
            <CarteProduit
              etat={stockDe(p.id) === 0 ? 'rupture' : ajoutesIds.has(p.id) ? 'ajoute' : 'defaut'}
              produit={{
                id: p.id,
                nom: p.nom,
                reference: p.ref,
                tailleLot: p.tailleLot,
                prixLot: p.prixLot,
                prixUnitaire: getPrixUnitaire(p),
                stock: p.stock,
                imageUrl: p.image,
              }}
              connecte
              onAjouter={handleAjouter}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
