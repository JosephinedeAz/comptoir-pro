'use client';

import { useState, useId } from 'react';
import { useRouter } from 'next/navigation';
import Modale from '../feedback/Modale';
import Champ from '../saisie/Champ';
import Bouton from '../boutons/Bouton';
import { useSession } from '@/lib/session';
import { useModaleConnexion } from '@/lib/modaleConnexion';

export default function ModaleConnexion() {
  const { ouverte, fermer } = useModaleConnexion();
  const { connecter } = useSession();
  const router = useRouter();
  const titreId = useId();

  const [email, setEmail] = useState('sophie@bistrot-halles.fr');
  const [motDePasse, setMotDePasse] = useState('motdepasse1');
  const [erreurEmail, setErreurEmail] = useState('');
  const [erreurMdp, setErreurMdp] = useState('');

  if (!ouverte) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let valide = true;
    if (!email.trim()) { setErreurEmail('Champ obligatoire'); valide = false; } else setErreurEmail('');
    if (!motDePasse.trim()) { setErreurMdp('Champ obligatoire'); valide = false; } else setErreurMdp('');
    if (!valide) return;
    connecter();
    fermer();
    router.push('/espace');
  }

  return (
    <Modale onFermer={fermer} aria-labelledby={titreId}>
      <div className="w-[480px] bg-creme-100 rounded-bloc p-8 flex flex-col gap-5">
        {/* En-tête */}
        <div className="flex items-center justify-between">
          <h2 id={titreId} className="text-titre-02 font-semibold text-encre">Se connecter</h2>
          <button
            type="button"
            onClick={fermer}
            aria-label="Fermer"
            className="text-corps-l text-encre hover:opacity-60 transition-opacity duration-200 leading-none"
          >
            ✕
          </button>
        </div>

        <p className="text-corps text-encre-secondaire">
          Retrouvez vos prix négociés et vos commandes habituelles.
        </p>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <Champ
            libelle="E-mail professionnel"
            type="email"
            value={email}
            onChange={setEmail}
            erreur={erreurEmail}
          />
          <Champ
            libelle="Mot de passe"
            type="password"
            value={motDePasse}
            onChange={setMotDePasse}
            erreur={erreurMdp}
          />

          <div className="flex justify-start">
            <Bouton variante="03" href="#">Mot de passe oublié ?</Bouton>
          </div>

          <Bouton variante="02" pleineLargeur type="submit">
            Se connecter
          </Bouton>
        </form>

        <div className="flex items-center gap-2">
          <span className="text-corps text-encre-secondaire">Pas encore client ?</span>
          <Bouton variante="03" href="#">Créer un compte</Bouton>
        </div>
      </div>
    </Modale>
  );
}
