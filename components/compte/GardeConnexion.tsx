'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/lib/session';
import { useModaleConnexion } from '@/lib/modaleConnexion';

interface Props { children: React.ReactNode }

export default function GardeConnexion({ children }: Props) {
  const { connecte } = useSession();
  const { ouvrir } = useModaleConnexion();
  const router = useRouter();

  useEffect(() => {
    if (!connecte) {
      router.replace('/');
      ouvrir();
    }
  }, [connecte, router, ouvrir]);

  if (!connecte) return null;
  return <>{children}</>;
}
