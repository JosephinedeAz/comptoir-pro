'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePanier } from '@/lib/panier';
import { useStock } from '@/lib/stock';
import { useCommandes } from '@/lib/commandes';
import { useSession } from '@/lib/session';
import { getProduitById } from '@/data/produits';
import LignePanier from '@/components/commande/LignePanier';
import TotalCommande from '@/components/commande/TotalCommande';
import Message from '@/components/feedback/Message';
import Bouton from '@/components/boutons/Bouton';

export default function PageRecapitulatif() {
  const { lignes, vider } = usePanier();
  const { stockDe, decrementer } = useStock();
  const { confirmerCommande } = useCommandes();
  const { client } = useSession();
  const router = useRouter();

  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const navigationConfirmation = useRef(false);

  useEffect(() => {
    if (lignes.length === 0 && !navigationConfirmation.current) {
      router.replace('/panier');
    }
  }, [lignes, router]);

  const lignesEnrichies = lignes.flatMap(l => {
    const p = getProduitById(l.produitId);
    if (!p) return [];
    return [{
      id: l.produitId,
      nom: p.nom,
      reference: p.ref,
      tailleLot: p.tailleLot,
      prixUnitaireLot: p.prixLot / p.tailleLot,
      quantite: l.quantite,
      stock: stockDe(l.produitId),
      imageUrl: p.image,
    }];
  });

  const sousTotal = lignes.reduce((acc, l) => {
    const p = getProduitById(l.produitId);
    return acc + (p ? p.prixLot * l.quantite : 0);
  }, 0);

  function handleConfirmer() {
    if (enCours) return;
    setEnCours(true);
    setErreur(null);

    const result = confirmerCommande(
      lignes.map(l => ({ produitId: l.produitId, quantite: l.quantite })),
      stockDe,
      decrementer,
      vider,
    );

    if (!result.ok) {
      setEnCours(false);
      setErreur(result.erreur ?? 'Une erreur est survenue.');
      return;
    }

    navigationConfirmation.current = true;
    router.replace(`/commande/confirmation/${result.commandeId}`);
  }

  if (lignes.length === 0) return null;

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-titre-01 font-semibold text-encre">Vérifiez votre commande</h1>

      {erreur && <Message type="erreur">{erreur}</Message>}

      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Lignes */}
        <div className="col-span-8 min-w-0 bg-creme-100 rounded-bloc px-6 pt-4 pb-8 flex flex-col">
          <div className="border-b border-bordure py-4 flex flex-col gap-1">
            <span className="text-label font-medium text-encre">Livraison</span>
            <span className="text-corps text-encre-secondaire">
              {client?.etablissement} · 12 rue des Halles, 33000 {client?.ville} · livraison prévue le 18/12
            </span>
          </div>

          {lignesEnrichies.map(l => (
            <LignePanier key={l.id} mode="lecture" produit={l} />
          ))}

          <div className="pt-5">
            <Bouton variante="03" href="/panier">← Modifier le panier</Bouton>
          </div>
        </div>

        {/* Total */}
        <div className="col-span-4 min-w-0">
          <TotalCommande
            contexte="recapitulatif"
            sousTotal={sousTotal}
            onAction={handleConfirmer}
            enCours={enCours}
          />
        </div>
      </div>
    </div>
  );
}
