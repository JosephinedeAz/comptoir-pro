'use client';

import { useModaleConnexion } from '@/lib/modaleConnexion';
import Bouton from '../boutons/Bouton';

export default function BoutonConnexionHero() {
  const { ouvrir } = useModaleConnexion();
  return (
    <Bouton variante="03" onClick={ouvrir}>
      Déjà client ? Se connecter
    </Bouton>
  );
}
