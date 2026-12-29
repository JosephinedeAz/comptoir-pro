'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/lib/session';

export default function RedirectionEspace() {
  const { connecte, pret } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (pret && connecte) router.replace('/espace');
  }, [pret, connecte, router]);
  return null;
}
