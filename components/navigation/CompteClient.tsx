'use client';

import { useState, useRef, useEffect } from 'react';
import MenuEspaceClient from './MenuEspaceClient';

interface Props {
  etablissement: string;
}

export default function CompteClient({ etablissement }: Props) {
  const [ouvert, setOuvert] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOuvert(false);
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOuvert(false);
    }
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOuvert(!ouvert)}
        aria-expanded={ouvert}
        className="flex flex-col items-start transition-opacity duration-200 hover:opacity-70"
      >
        <span className="text-label font-medium text-encre">Espace client ▾</span>
        <span className="text-petit text-encre-secondaire">{etablissement}</span>
      </button>
      {ouvert && (
        <div className="absolute top-full right-0 mt-2 z-50">
          <MenuEspaceClient actif="tableau-de-bord" />
        </div>
      )}
    </div>
  );
}
