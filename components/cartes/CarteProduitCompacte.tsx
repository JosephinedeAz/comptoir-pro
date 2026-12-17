'use client';

import Link from 'next/link';
import { useStock } from '@/lib/stock';

interface Props {
  produitId: string;
  nom: string;
  prixLot: number;
  prixUnitaire: number;
  href: string;
  imageUrl?: string;
}

export default function CarteProduitCompacte({ produitId, nom, prixLot, prixUnitaire, href, imageUrl }: Props) {
  const { stockDe } = useStock();
  const stock = stockDe(produitId);
  const rupture = stock === 0;
  const limite = stock > 0 && stock <= 10;

  function fmt2(n: number) {
    return n.toFixed(2).replace('.', ',');
  }

  return (
    <Link href={href} className="block w-40 bg-blanc border border-bordure rounded-carte p-3 flex flex-col gap-2 hover:border-vert-500 transition-colors duration-200">
      <div
        className="h-[104px] rounded-controle bg-creme-200"
        style={imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover' } : {}}
        aria-hidden="true"
      />
      <span className="text-[16px] font-medium text-encre leading-snug">{nom}</span>
      <div className="flex flex-col gap-0.5">
        <span className="text-[18px] font-semibold text-encre">{fmt2(prixLot)} € HT / lot</span>
        <span className="text-petit text-encre-secondaire">{fmt2(prixUnitaire)} € HT / u.</span>
      </div>
      <span className="text-petit">
        {rupture ? (
          <span className="text-erreur">● Rupture de stock</span>
        ) : limite ? (
          <span className="text-alerte">● Stock limité · {stock} lots</span>
        ) : (
          <span className="text-succes">● En stock</span>
        )}
      </span>
    </Link>
  );
}
