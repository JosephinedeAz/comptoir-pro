'use client';

import { useState } from 'react';
import { useSession } from '@/lib/session';
import { useStock } from '@/lib/stock';
import { usePanier } from '@/lib/panier';
import SelecteurQuantite from '@/components/saisie/SelecteurQuantite';
import Bouton from '@/components/boutons/Bouton';

function fmt(n: number) {
  return n.toFixed(2).replace('.', ',');
}

interface Props {
  produitId: string;
  tailleLot: number;
  prixLot: number;
  prixPublic: number;
}

export default function SectionAchat({ produitId, tailleLot, prixLot, prixPublic }: Props) {
  const { connecte } = useSession();
  const { stockDe } = useStock();
  const { ajouter, lignes } = usePanier();
  const stock = stockDe(produitId);
  const [quantite, setQuantite] = useState(1);

  const enPanier = lignes.some(l => l.produitId === produitId);
  const prix = connecte ? prixLot : prixPublic;
  const prixUnitaire = prix / tailleLot;
  const etatSelecteur = stock === 0 ? 'desactive' : quantite >= stock ? 'max' : 'defaut';

  function handleAjouter() {
    if (!connecte || stock === 0 || quantite < 1 || quantite > stock) return;
    ajouter(produitId, quantite);
  }

  return (
    <>
      {/* Prix */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <span className="text-prix-l font-semibold text-encre">
            {fmt(prix)} € HT / lot
          </span>
          {connecte && (
            <span className="bg-vert-100 text-vert-700 text-petit px-[10px] py-[3px] rounded-plein">
              Votre prix négocié
            </span>
          )}
        </div>
        <p className="text-corps text-encre-secondaire">
          soit {fmt(prixUnitaire)} € HT / unité
        </p>
      </div>

      {/* Stock */}
      {stock === 0 ? (
        <span className="text-erreur text-label font-medium">● Rupture de stock · réassort sous 10 jours</span>
      ) : stock <= 10 ? (
        <span className="text-alerte text-label font-medium">● Stock limité · {stock} lots disponibles</span>
      ) : (
        <span className="text-succes text-label font-medium">● En stock · {stock} lots</span>
      )}

      <div className="h-px bg-bordure w-full" />

      {/* Sélecteur + panier */}
      {connecte && (
        <div className="flex flex-col gap-3">
          <p className="text-label font-medium text-encre">Quantité (en lots de {tailleLot})</p>
          <div className="w-[280px]">
            <SelecteurQuantite
              valeur={quantite}
              max={stock}
              tailleLot={tailleLot}
              prixLot={prixLot}
              etat={etatSelecteur}
              onChange={setQuantite}
            />
          </div>
          <Bouton
            variante={enPanier ? '01' : '02'}
            onClick={handleAjouter}
            disabled={stock === 0}
          >
            {enPanier ? 'Mettre à jour le panier' : 'Ajouter au panier'}
          </Bouton>
        </div>
      )}
    </>
  );
}
