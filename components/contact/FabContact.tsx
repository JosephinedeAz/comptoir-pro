'use client';

import { useState } from 'react';
import Contact from '../icones/Contact';
import FenetreChat from './FenetreChat';

interface Props { connecte: boolean }

export default function FabContact({ connecte }: Props) {
  const [infobulleVisible, setInfobulleVisible] = useState(false);
  const [chatOuvert, setChatOuvert] = useState(false);

  const texteInfobulle = connecte
    ? 'Des questions ? Contactez Claire'
    : 'Des questions ? Contactez un commercial';

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        {infobulleVisible && (
          <span className="bg-encre text-blanc text-label font-medium rounded-carte px-3 py-2 whitespace-nowrap">
            {texteInfobulle}
          </span>
        )}
        <button
          type="button"
          onClick={() => setChatOuvert(true)}
          onMouseEnter={() => setInfobulleVisible(true)}
          onMouseLeave={() => setInfobulleVisible(false)}
          aria-label={texteInfobulle}
          className="w-14 h-14 rounded-full bg-vert-500 text-blanc flex items-center justify-center transition-all duration-200 hover:bg-vert-700"
          style={{ boxShadow: infobulleVisible ? '0 6px 18px rgba(24,16,41,0.28)' : '0 4px 12px rgba(24,16,41,0.18)' }}
        >
          <Contact size={24} />
        </button>
      </div>

      {chatOuvert && (
        <FenetreChat connecte={connecte} onFermer={() => setChatOuvert(false)} />
      )}
    </>
  );
}
