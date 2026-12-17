'use client';

import { usePathname } from 'next/navigation';
import GardeConnexion from '@/components/compte/GardeConnexion';
import EtapesCommande from '@/components/commande/EtapesCommande';

export default function CommandeLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const etape: 'panier' | 'recapitulatif' | 'confirmation' =
    pathname.includes('/confirmation') ? 'confirmation'
    : pathname.includes('/recapitulatif') ? 'recapitulatif'
    : 'panier';

  return (
    <GardeConnexion>
      <div className="mt-8 mb-[88px] flex flex-col gap-5">
        <EtapesCommande etape={etape} />
        {children}
      </div>
    </GardeConnexion>
  );
}
