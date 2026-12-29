'use client';

import { useRouter } from 'next/navigation';
import { usePanier } from '@/lib/panier';
import { useSession } from '@/lib/session';
import { useModaleConnexion } from '@/lib/modaleConnexion';
import { getProduitById } from '@/data/produits';
import { useStock } from '@/lib/stock';
import EtapesCommande from '@/components/commande/EtapesCommande';
import LignePanier from '@/components/commande/LignePanier';
import TotalCommande from '@/components/commande/TotalCommande';
import Bouton from '@/components/boutons/Bouton';

export default function ContenuPanier() {
  const { lignes, modifier, retirer } = usePanier();
  const { connecte } = useSession();
  const { ouvrir } = useModaleConnexion();
  const { stockDe } = useStock();
  const router = useRouter();

  type LigneEnrichie = {
    id: string; nom: string; reference: string; tailleLot: number;
    prixUnitaireLot: number; quantite: number; stock: number;
    imageUrl?: string; quantiteDemandee?: number;
  };

  const lignesAvecProduit: LigneEnrichie[] = lignes.flatMap(l => {
    const p = getProduitById(l.produitId);
    if (!p) return [];
    return [{ id: l.produitId, nom: p.nom, reference: p.ref, tailleLot: p.tailleLot, prixUnitaireLot: p.prixLot, quantite: l.quantite, stock: stockDe(l.produitId), imageUrl: p.image, quantiteDemandee: l.quantiteDemandee }];
  });

  const nbProduits = lignes.length;
  const sousTotal = lignesAvecProduit.reduce((acc, l) => acc + l.prixUnitaireLot * l.quantite, 0);

  function handleVerifier() {
    if (!connecte) {
      ouvrir();
      return;
    }
    router.push('/commande/recapitulatif');
  }

  return (
    <div className="mt-8 mb-[88px] flex flex-col gap-8">
      {/* En-tête */}
      <div className="flex flex-col gap-5">
        <EtapesCommande etape="panier" />
        <div className="flex items-baseline gap-4">
          <h1 className="text-titre-01 font-semibold text-encre">Mon panier</h1>
          {nbProduits > 0 && (
            <p className="text-corps text-encre-secondaire">
              {nbProduits} produit{nbProduits > 1 ? 's' : ''} · conservé entre deux sessions
            </p>
          )}
        </div>
      </div>

      {/* Contenu */}
      {nbProduits > 0 && (
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Lignes */}
          <div className="col-span-8 min-w-0 bg-creme-100 rounded-bloc px-6 pt-4 pb-8 flex flex-col">
            {lignesAvecProduit.map(l => (
              <LignePanier
                key={l.id}
                mode={l.quantiteDemandee !== undefined && l.quantiteDemandee > l.quantite ? 'ajustee' : 'edition'}
                produit={l}
                onQuantiteChange={(id, q) => modifier(id, q)}
                onSupprimer={(id) => retirer(id)}
              />
            ))}

            {/* Liens bas */}
            <div className="flex gap-8 pt-5">
              <Bouton variante="03" href="/catalogue">← Continuer mes achats</Bouton>
              <Bouton variante="03" href="#">Ajouter par référence →</Bouton>
            </div>
          </div>

          {/* Total */}
          <div className="col-span-4 min-w-0">
            <TotalCommande
              contexte="panier"
              sousTotal={sousTotal}
              onAction={handleVerifier}
            />
          </div>
        </div>
      )}
    </div>
  );
}
