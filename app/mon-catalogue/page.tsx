import type { Metadata } from 'next';
import GardeConnexion from '@/components/compte/GardeConnexion';
import CatalogueFiltrable from '@/components/catalogue/CatalogueFiltrable';

export const metadata: Metadata = {
  title: 'Mon catalogue · Comptoir Pro',
};

export default async function PageMonCatalogue({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initialDejaCommandes = params['deja-commandes'] === '1';

  return (
    <GardeConnexion>
      <div className="mt-8 mb-[88px]">
        <CatalogueFiltrable initialDejaCommandes={initialDejaCommandes} />
      </div>
    </GardeConnexion>
  );
}
