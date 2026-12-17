import type { Metadata } from 'next';
import GardeConnexion from '@/components/compte/GardeConnexion';
import SectionEspace from '@/components/espace/SectionEspace';

export const metadata: Metadata = {
  title: 'Mon espace · Comptoir Pro',
};

export default function PageEspace() {
  return (
    <GardeConnexion>
      <div className="mt-8 mb-[88px] flex flex-col gap-8">
        <SectionEspace />
      </div>
    </GardeConnexion>
  );
}
