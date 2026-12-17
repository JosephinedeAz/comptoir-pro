'use client';

import { useState } from 'react';
import { produits, getPrixUnitaire } from '@/data/produits';
import { usePanier } from '@/lib/panier';
import CarteProduit from '@/components/cartes/CarteProduit';

const IDS_SELECTION = ['carafe-bistrot', 'assiette-plate-bistro', 'bac-gastro-inox', 'gant-nitrile-noir-m'];

export default function SectionSelections() {
  const { ajouter } = usePanier();
  const [ajoutesIds, setAjoutesIds] = useState<Set<string>>(new Set());

  const produitsSelection = IDS_SELECTION.map(id => produits.find(p => p.id === id)!);

  function handleAjouter(id: string, quantite: number) {
    ajouter(id, quantite);
    setAjoutesIds(prev => new Set(prev).add(id));
  }

  return (
    <div className="bg-creme-100 rounded-bloc p-10 flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-titre-03 font-semibold text-encre">Sélectionné pour la restauration</h2>
        <p className="text-corps text-encre-secondaire">D'après votre métier et vos commandes · vos prix appliqués</p>
      </div>

      <div className="flex gap-4">
        {produitsSelection.map(p => (
          <CarteProduit
            key={p.id}
            etat={p.stock === 0 ? 'rupture' : ajoutesIds.has(p.id) ? 'ajoute' : 'defaut'}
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
        ))}
      </div>
    </div>
  );
}
