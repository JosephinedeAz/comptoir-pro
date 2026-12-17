'use client';

import { useState } from 'react';
import CaseACocher from './CaseACocher';

interface Option {
  label: string;
  value: string;
}

interface Props {
  titre: string;
  options: Option[];
  valeurs: string[];
  onChange: (valeurs: string[]) => void;
  ouvertInitial?: boolean;
}

export default function GroupeFiltre({ titre, options, valeurs, onChange, ouvertInitial = true }: Props) {
  const [ouvert, setOuvert] = useState(ouvertInitial);

  function toggle(value: string, checked: boolean) {
    if (checked) {
      onChange([...valeurs, value]);
    } else {
      onChange(valeurs.filter(v => v !== value));
    }
  }

  return (
    <div className="w-[248px] border-b border-bordure py-4">
      <button
        type="button"
        onClick={() => setOuvert(!ouvert)}
        aria-expanded={ouvert}
        className="w-full flex items-center justify-between text-label font-medium text-encre transition-colors duration-200 hover:text-vert-500"
      >
        <span>{titre}</span>
        <span className="text-corps-l">{ouvert ? '–' : '+'}</span>
      </button>
      {ouvert && (
        <div className="flex flex-col gap-[10px] mt-3">
          {options.map(opt => (
            <CaseACocher
              key={opt.value}
              libelle={opt.label}
              value={opt.value}
              checked={valeurs.includes(opt.value)}
              onChange={checked => toggle(opt.value, checked)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
