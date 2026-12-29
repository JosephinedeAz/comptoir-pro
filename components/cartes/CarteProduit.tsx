'use client';

import { useState } from 'react';
import Link from 'next/link';
import SelecteurQuantite from '../saisie/SelecteurQuantite';
import Bouton from '../boutons/Bouton';
import { useStock } from '@/lib/stock';

export interface DonneesProduit {
  id: string;
  nom: string;
  reference: string;
  tailleLot: number;
  prixLot: number;
  prixUnitaire: number;
  stock: number;
  imageUrl?: string;
  rythmeAchat?: string;
}

interface Props {
  etat: 'defaut' | 'ajoute' | 'rupture';
  produit: DonneesProduit;
  connecte?: boolean;
  onAjouter?: (id: string, quantite: number) => void;
}

export default function CarteProduit({ etat, produit, connecte = false, onAjouter }: Props) {
  const { stockDe } = useStock();
  const stockActuel = stockDe(produit.id);
  const [quantite, setQuantite] = useState(1);

  function fmt2(n: number) {
    return n.toFixed(2).replace('.', ',');
  }

  return (
    <div className="w-full bg-blanc border border-bordure rounded-carte p-4 flex flex-col gap-3 relative">
      {/* Photo */}
      <div
        className="flex-1 min-h-[180px] max-h-[360px] rounded-controle bg-creme-200"
        style={produit.imageUrl ? { backgroundImage: `url(${produit.imageUrl})`, backgroundSize: 'cover' } : {}}
        aria-hidden="true"
      />

      {/* Nom — lien étendu à toute la carte via after */}
      <div className="flex flex-col gap-1">
        <Link
          href={`/produit/${produit.id}`}
          className="text-[18px] font-medium text-encre hover:underline after:absolute after:inset-0"
        >
          {produit.nom}
        </Link>
        <span className="text-petit text-encre-secondaire">Réf. {produit.reference} · Lot de {produit.tailleLot}</span>
      </div>

      {/* Prix */}
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-prix text-encre">{fmt2(produit.prixLot)} € HT / lot</span>
          {connecte && (
            <span className="text-petit text-vert-700 bg-vert-100 rounded-plein px-2 py-0.5">
              Votre prix
            </span>
          )}
        </div>
        <span className="text-petit text-encre-secondaire">{fmt2(produit.prixUnitaire)} € HT / u.</span>
      </div>

      {/* Stock */}
      <div className="flex flex-col gap-1">
        <span className="text-petit">
          {etat === 'rupture' || stockActuel === 0 ? (
            <span className="text-erreur">● Rupture de stock · réassort sous 10 jours</span>
          ) : (
            <span className="text-succes">● En stock · {stockActuel} lots</span>
          )}
        </span>
        {produit.rythmeAchat && (
          <span className="text-petit text-encre-secondaire">Vous en commandez {produit.rythmeAchat}</span>
        )}
      </div>

      {/* Ajout — au-dessus du lien */}
      <div className="relative z-10 flex flex-col gap-[10px]">
        <SelecteurQuantite
          valeur={quantite}
          max={stockActuel}
          tailleLot={produit.tailleLot}
          etat={etat === 'rupture' || stockActuel === 0 ? 'desactive' : 'defaut'}
          onChange={setQuantite}
        />
        {etat === 'ajoute' ? (
          <button
            type="button"
            className="w-full h-10 px-5 rounded-controle border border-[1.5px] text-bouton font-semibold bg-vert-100 text-vert-700 border-vert-700 transition-all duration-200"
            disabled
          >
            ✓ Ajouté
          </button>
        ) : (
          <Bouton
            variante="02"
            pleineLargeur
            disabled={etat === 'rupture'}
            onClick={() => onAjouter?.(produit.id, quantite)}
          >
            {etat === 'rupture' ? 'Indisponible' : 'Ajouter'}
          </Bouton>
        )}
      </div>
    </div>
  );
}
