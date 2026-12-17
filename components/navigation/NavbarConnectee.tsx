'use client';

import { useSession } from '@/lib/session';
import { useModaleConnexion } from '@/lib/modaleConnexion';
import { usePanier } from '@/lib/panier';
import Navbar from './Navbar';

export default function NavbarConnectee() {
  const { connecte, pret, client } = useSession();
  const { ouvrir } = useModaleConnexion();
  const { nbArticles } = usePanier();

  // Tant que sessionStorage n'est pas encore lu, affiche visiteur pour éviter le flash
  const profil = pret && connecte ? 'client' : 'visiteur';

  return (
    <Navbar
      profil={profil}
      nbArticles={nbArticles}
      etablissement={client?.etablissement}
      onSeConnecter={ouvrir}
    />
  );
}
