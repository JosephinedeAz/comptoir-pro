import type { Metadata } from 'next';
import ContenuPanier from '@/components/panier/ContenuPanier';

export const metadata: Metadata = {
  title: 'Panier · Comptoir Pro',
};

export default function PagePanier() {
  return <ContenuPanier />;
}
