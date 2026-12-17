'use client';

import { useState, useEffect, useRef } from 'react';
import Contact from '../icones/Contact';
import Fermer from '../icones/Fermer';
import Envoyer from '../icones/Envoyer';

interface Message {
  id: string;
  texte: string;
  auteur: 'commercial' | 'client';
  heure: string;
}

interface Props {
  connecte: boolean;
  onFermer: () => void;
}

export default function FenetreChat({ connecte, onFermer }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      texte: 'Joignez-nous au 01 20 30 40 50 ou saisissez votre message dans le chat.',
      auteur: 'commercial',
      heure: 'à l\'instant',
    },
  ]);
  const [saisie, setSaisie] = useState('');
  const fenetrRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const nomCommercial = connecte ? 'Claire Martin' : 'Service commercial';
  const soustitre = connecte ? 'Votre commerciale attitrée · en ligne' : 'Comptoir Pro · lun.–ven. 8h–18h';
  const nomCourt = connecte ? 'Claire' : 'Comptoir Pro';

  useEffect(() => {
    inputRef.current?.focus();

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onFermer();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onFermer]);

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === e.currentTarget) onFermer();
  }

  function envoyer() {
    const texte = saisie.trim();
    if (!texte) return;
    setMessages(prev => [
      ...prev,
      { id: String(Date.now()), texte, auteur: 'client', heure: 'à l\'instant' },
    ]);
    setSaisie('');
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      envoyer();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(24,16,41,0.4)' }}
      onClick={handleOverlayClick}
    >
      <div
        ref={fenetrRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Chat avec ${nomCommercial}`}
        className="w-[380px] bg-creme-100 rounded-bloc overflow-hidden flex flex-col"
        style={{ boxShadow: '0 12px 32px rgba(24,16,41,0.22)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* En-tête */}
        <div className="bg-vert-500 px-5 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-vert-700 flex items-center justify-center shrink-0">
            <Contact size={20} className="text-blanc" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[16px] font-semibold text-blanc truncate">{nomCommercial}</p>
            <p className="text-petit text-vert-100">{soustitre}</p>
          </div>
          <button
            type="button"
            onClick={onFermer}
            aria-label="Fermer le chat"
            className="text-blanc hover:opacity-70 transition-opacity duration-200 shrink-0"
          >
            <Fermer size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="h-[280px] overflow-y-auto p-5 flex flex-col gap-2">
          {messages.map(msg => (
            <div key={msg.id} className={msg.auteur === 'client' ? 'flex flex-col items-end' : 'flex flex-col items-start'}>
              <div
                className="max-w-[280px] bg-blanc border border-bordure rounded-carte px-[14px] py-3 text-corps text-encre"
              >
                {msg.texte}
              </div>
              <span className="text-petit text-encre-secondaire mt-1">
                {msg.auteur === 'client' ? 'Vous' : nomCourt} · {msg.heure}
              </span>
            </div>
          ))}
        </div>

        {/* Saisie */}
        <div className="bg-blanc border-t border-bordure px-4 py-3 flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={saisie}
            onChange={e => setSaisie(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Écrivez votre message…"
            className="flex-1 bg-transparent text-corps text-encre placeholder:text-encre-secondaire focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={envoyer}
            aria-label="Envoyer"
            className="w-10 h-10 rounded-full bg-vert-500 text-blanc flex items-center justify-center hover:bg-vert-700 transition-colors duration-200"
          >
            <Envoyer size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
