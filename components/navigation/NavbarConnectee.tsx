'use client';

import { useSession } from '@/lib/session';
import { useModaleConnexion } from '@/lib/modaleConnexion';
import Navbar from './Navbar';

export default function NavbarConnectee() {
  const { connecte, client } = useSession();
  const { ouvrir } = useModaleConnexion();

  return (
    <Navbar
      profil={connecte ? 'client' : 'visiteur'}
      nbArticles={0}
      etablissement={client?.etablissement}
      onSeConnecter={ouvrir}
    />
  );
}
