'use client';

import { useState } from 'react';
import Image from 'next/image';
import GardeConnexion from '@/components/compte/GardeConnexion';
import MenuEspaceClient from '@/components/navigation/MenuEspaceClient';
import FenetreChat from '@/components/contact/FenetreChat';
import Bouton from '@/components/boutons/Bouton';
import { useSession } from '@/lib/session';

function Contenu() {
  const { client } = useSession();
  const [chatOuvert, setChatOuvert] = useState(false);
  const [objet, setObjet] = useState('');
  const [message, setMessage] = useState('');

  const nomCommerciale = client?.commerciale ?? 'Claire Martin';
  const prenom = nomCommerciale.split(' ')[0];

  return (
    <>
      <div className="mt-8 mb-[88px] grid grid-cols-12 gap-6 items-start">
        <div className="col-span-3 min-w-0"><MenuEspaceClient actif="mon-commercial" /></div>

        <div className="col-span-9 min-w-0 flex flex-col gap-6">
          <h1 className="text-titre-01 font-semibold text-encre">Mon commercial</h1>

          {/* Carte contact */}
          <div className="bg-creme-100 rounded-bloc px-10 py-8 flex gap-8 items-center">
            <div className="w-40 h-40 rounded-full overflow-hidden shrink-0 bg-creme-200 flex items-center justify-center">
              <Image
                src="/images/profil-commercial.png"
                alt={nomCommerciale}
                width={160}
                height={160}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-titre-02 font-semibold text-encre">{nomCommerciale}</p>
              <p className="text-corps-l text-encre-secondaire">
                Votre commerciale attitrée · Bordeaux et Gironde
              </p>
              <p className="text-corps text-encre">
                06 00 00 00 00 · claire.martin@comptoirpro.fr
              </p>
              <div className="flex gap-4 pt-3">
                <Bouton variante="02" onClick={() => setChatOuvert(true)}>
                  Envoyer un message
                </Bouton>
                <Bouton variante="01">
                  Être rappelé
                </Bouton>
              </div>
            </div>
          </div>

          {/* Formulaire message */}
          <div className="bg-creme-100 rounded-bloc px-10 py-8 flex flex-col gap-5">
            <h2 className="text-titre-03 font-semibold text-encre">Écrire à {prenom}</h2>

            <div className="flex flex-col gap-1.5">
              <label className="text-label font-medium text-encre">Objet</label>
              <input
                type="text"
                value={objet}
                onChange={e => setObjet(e.target.value)}
                placeholder="Demande de prix pour un volume"
                className="w-full border border-bordure rounded-controle px-[14px] py-3 text-corps text-encre bg-blanc placeholder:text-encre-secondaire focus-visible:outline-none focus-visible:border-2 focus-visible:border-vert-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-label font-medium text-encre">Votre message</label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder={`Bonjour ${prenom}, `}
                rows={4}
                className="w-full border-2 border-vert-500 rounded-controle px-[14px] py-3 text-corps text-encre bg-blanc placeholder:text-encre-secondaire focus-visible:outline-none resize-none"
              />
            </div>

            <div className="flex flex-col gap-2 items-start">
              <Bouton variante="02" onClick={() => setChatOuvert(true)}>
                Envoyer
              </Bouton>
              <p className="text-petit text-encre-secondaire">
                Réponse de {prenom} sous 24 h ouvrées.
              </p>
            </div>
          </div>
        </div>
      </div>

      {chatOuvert && (
        <FenetreChat connecte={true} onFermer={() => setChatOuvert(false)} />
      )}
    </>
  );
}

export default function PageCommercial() {
  return (
    <GardeConnexion>
      <Contenu />
    </GardeConnexion>
  );
}
