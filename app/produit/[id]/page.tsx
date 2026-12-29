import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Metadata } from 'next';
import { produits } from '@/data/produits';
import FilAriane from '@/components/navigation/FilAriane';
import SectionAchat from './StockProduit';

export function generateStaticParams() {
  return produits.map(p => ({ id: p.id }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const produit = produits.find(p => p.id === id);
  if (!produit) return { title: 'Produit introuvable · Comptoir Pro' };
  return { title: `${produit.nom} · Comptoir Pro` };
}

export default async function PageProduit({ params }: Props) {
  const { id } = await params;
  const produit = produits.find(p => p.id === id);
  if (!produit) notFound();

  const photoSrc = produit.imageFiche ?? produit.image ?? null;

  const categorieLabel =
    produit.categorie.charAt(0).toUpperCase() + produit.categorie.slice(1);

  return (
    <div className="mt-8 mb-[88px] flex flex-col gap-6">
      <FilAriane segments={[
        { libelle: 'Accueil', href: '/' },
        { libelle: categorieLabel, href: `/catalogue/${produit.categorie}` },
        { libelle: produit.nom },
      ]} />

      <div className="bg-creme-100 rounded-bloc p-10 grid grid-cols-12 gap-6 items-start">
        {/* Galerie */}
        <div className="col-span-6 min-w-0 flex flex-col gap-3">
          <div className="w-full h-[480px] rounded-carte overflow-hidden bg-creme-200 flex items-center justify-center">
            {photoSrc ? (
              <Image
                src={photoSrc}
                alt={produit.nom}
                width={560}
                height={480}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-petit text-encre-secondaire">photo fabricant (fond blanc)</span>
            )}
          </div>
          <div className="flex gap-3">
            <div className="w-20 h-20 rounded-carte bg-vert-100 shrink-0" />
            <div className="w-20 h-20 rounded-carte bg-creme-200 shrink-0" />
            <div className="w-20 h-20 rounded-carte bg-creme-200 shrink-0" />
            <div className="w-20 h-20 rounded-carte bg-creme-200 shrink-0" />
          </div>
        </div>

        {/* Informations */}
        <div className="col-span-6 min-w-0 flex flex-col gap-5">
          {/* Identification */}
          <div className="flex flex-col gap-2">
            <h1 className="text-titre-01 font-semibold text-encre">{produit.nom}</h1>
            <p className="text-corps text-encre-secondaire">
              Réf. {produit.ref} · Vendu par lot de {produit.tailleLot}
            </p>
          </div>

          {/* Prix + stock + sélecteur + panier (client) */}
          <SectionAchat
            produitId={produit.id}
            tailleLot={produit.tailleLot}
            prixLot={produit.prixLot}
            prixPublic={produit.prixPublic ?? produit.prixLot}
          />

          {/* Caractéristiques */}
          {produit.caracteristiques && (
            <div className="flex flex-col gap-1.5 pt-2">
              <p className="text-label font-medium text-encre">Caractéristiques</p>
              <p className="text-corps text-encre-secondaire">{produit.caracteristiques}</p>
              <p className="text-petit text-encre-secondaire">
                Livraison par nos équipes, selon vos conditions · Votre commerciale : Claire Martin
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
