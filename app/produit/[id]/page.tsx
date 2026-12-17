import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { produits } from '@/data/produits';
import FilAriane from '@/components/navigation/FilAriane';
import StockProduit from './StockProduit';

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

  return (
    <div className="mt-8 mb-[88px] flex flex-col gap-6">
      <FilAriane segments={[
        { libelle: 'Accueil', href: '/' },
        { libelle: produit.categorie.charAt(0).toUpperCase() + produit.categorie.slice(1), href: `/catalogue/${produit.categorie}` },
        { libelle: produit.nom },
      ]} />
      <div className="bg-blanc rounded-bloc p-10 flex flex-col gap-4">
        <h1 className="text-titre-01 font-semibold text-encre">{produit.nom}</h1>
        <p className="text-petit text-encre-secondaire">Réf. {produit.ref} · Lot de {produit.tailleLot}</p>
        <StockProduit produitId={produit.id} />
      </div>
    </div>
  );
}
