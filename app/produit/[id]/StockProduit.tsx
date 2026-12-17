'use client';

import { useStock } from '@/lib/stock';

export default function StockProduit({ produitId }: { produitId: string }) {
  const { stockDe } = useStock();
  const stock = stockDe(produitId);
  if (stock === 0) return <span className="text-erreur text-petit">● Rupture de stock · réassort sous 10 jours</span>;
  if (stock <= 10) return <span className="text-alerte text-petit">● Stock limité · {stock} lots disponibles</span>;
  return <span className="text-succes text-petit">● En stock · {stock} lots disponibles</span>;
}
