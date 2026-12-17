'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/lib/session';
import { useModaleConnexion } from '@/lib/modaleConnexion';

interface Props { children: React.ReactNode }

export default function GardeConnexion({ children }: Props) {
  const { connecte, pret } = useSession();
  const { ouvrir } = useModaleConnexion();
  const router = useRouter();

  useEffect(() => {
    if (pret && !connecte) {
      router.replace('/');
      ouvrir();
    }
  }, [pret, connecte, router, ouvrir]);

  // Attend la lecture de sessionStorage avant de décider
  if (!pret) return null;
  if (!connecte) return null;
  return <>{children}</>;
}
