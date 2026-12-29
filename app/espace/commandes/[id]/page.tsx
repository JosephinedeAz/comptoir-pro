'use client';

import { use, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import GardeConnexion from '@/components/compte/GardeConnexion';
import MenuEspaceClient from '@/components/navigation/MenuEspaceClient';
import StatutCommande from '@/components/feedback/StatutCommande';
import LignePanier from '@/components/commande/LignePanier';
import TotalCommande from '@/components/commande/TotalCommande';
import Bouton from '@/components/boutons/Bouton';
import { useCommandes } from '@/lib/commandes';
import { useStock } from '@/lib/stock';
import { getProduitById } from '@/data/produits';
import type { Commande } from '@/data/commandes';

function datelivraison(date: string): string {
  const [d, m, y] = date.split('/').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + 2);
  return `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`;
}

function sousTotalCommande(commande: Commande): number {
  if (commande.montantHT !== undefined) return commande.montantHT;
  return commande.lignes.reduce((acc, l) => {
    const p = getProduitById(l.produitId);
    return acc + (p ? p.prixLot * l.quantite : 0);
  }, 0);
}

function Contenu({ id }: { id: string }) {
  const router = useRouter();
  const { getCommande } = useCommandes();
  const { stockDe } = useStock();
  const commande = getCommande(id);

  useEffect(() => {
    if (commande === undefined) {
      router.replace('/espace/tableau-de-bord');
    }
  }, [commande, router]);

  if (!commande) return null;

  const sousTotal = sousTotalCommande(commande);
  const statut = commande.statut ?? 'confirmee';

  return (
    <div className="mt-8 mb-[88px] grid grid-cols-12 gap-6 items-start">
      <div className="col-span-3 min-w-0"><MenuEspaceClient actif="mes-commandes" /></div>

      <div className="col-span-9 min-w-0 flex flex-col gap-6">
        {/* Fil d'Ariane */}
        <p className="text-petit text-encre-secondaire">
          <span className="cursor-pointer hover:underline" onClick={() => router.push('/espace/commandes')}>
            Mes commandes
          </span>
          {' › '}{commande.id}
        </p>

        {/* Titre */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-titre-02 font-semibold text-encre">Commande {commande.id}</h1>
            <StatutCommande statut={statut} />
          </div>
          <Bouton variante="02" href="/espace">
            Repasser cette commande
          </Bouton>
        </div>

        {/* Méta */}
        <p className="text-corps text-encre-secondaire">
          Passée le {commande.date} · livraison prévue le {datelivraison(commande.date)} · Le Bistrot des Halles, 12 rue des Halles, 33000 Bordeaux
        </p>

        {/* Lignes + totaux */}
        <div className="bg-creme-100 rounded-bloc px-8 pb-8 pt-2 flex flex-col">
          {commande.lignes.map(ligne => {
            const produit = getProduitById(ligne.produitId);
            if (!produit) return null;
            return (
              <LignePanier
                key={ligne.produitId}
                mode="lecture"
                produit={{
                  id: produit.id,
                  nom: produit.nom,
                  reference: produit.ref,
                  tailleLot: produit.tailleLot,
                  prixUnitaireLot: produit.prixLot,
                  quantite: ligne.quantite,
                  stock: stockDe(produit.id),
                  imageUrl: produit.image,
                }}
              />
            );
          })}

          {commande.lignes.length === 0 && (
            <p className="text-corps text-encre-secondaire py-5">Détail des lignes non disponible.</p>
          )}

          <div className="flex justify-end pt-5">
            <TotalCommande contexte="confirmation" sousTotal={sousTotal} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PageDetailCommande({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <GardeConnexion>
      <Contenu id={id} />
    </GardeConnexion>
  );
}
