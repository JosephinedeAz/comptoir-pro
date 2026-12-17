'use client';

import { useState } from 'react';
import Recherche from '../icones/Recherche';

interface Props {
  value?: string;
  onChange?: (v: string) => void;
  onSubmit?: (v: string) => void;
  className?: string;
}

export default function ChampRecherche({ value, onChange, onSubmit, className }: Props) {
  const [interne, setInterne] = useState('');
  const val = value ?? interne;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setInterne(e.target.value);
    onChange?.(e.target.value);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') onSubmit?.(val);
  }

  return (
    <div className={`flex items-center gap-[10px] h-11 px-[14px] bg-blanc border border-bordure rounded-controle transition-colors duration-200 focus-within:border-2 focus-within:border-vert-500 ${className ?? ''}`}>
      <Recherche size={24} className="text-encre-secondaire shrink-0" />
      <input
        type="search"
        value={val}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Nom ou référence produit"
        className="flex-1 bg-transparent text-corps text-encre-secondaire placeholder:text-encre-secondaire focus-visible:outline-none"
      />
    </div>
  );
}
