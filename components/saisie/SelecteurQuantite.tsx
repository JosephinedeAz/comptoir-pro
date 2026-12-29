'use client';

import { useState } from 'react';
import { validerQuantite } from '@/lib/quantite';

type EtatSelecteur = 'defaut' | 'max' | 'erreur' | 'desactive';

interface Props {
  valeur: number;
  max: number;
  tailleLot: number;
  prixLot?: number;
  etat?: EtatSelecteur;
  message?: string;
  onChange: (v: number) => void;
}

export default function SelecteurQuantite({ valeur, max, tailleLot, prixLot, etat = 'defaut', message, onChange }: Props) {
  const [saisie, setSaisie] = useState(String(valeur));
  const [editing, setEditing] = useState(false);
  const [erreurLocale, setErreurLocale] = useState<string | undefined>();

  const estDesactive = etat === 'desactive';
  const estMax = etat === 'max' || valeur >= max;
  const erreur = etat === 'erreur' ? message : erreurLocale;

  const lotLabel = `${valeur} lot${valeur > 1 ? 's' : ''}`;

  function decrementer() {
    if (estDesactive || valeur <= 1) return;
    const nouv = valeur - 1;
    setSaisie(String(nouv));
    setErreurLocale(undefined);
    onChange(nouv);
  }

  function incrementer() {
    if (estDesactive || valeur >= max) return;
    const nouv = valeur + 1;
    setSaisie(String(nouv));
    setErreurLocale(undefined);
    onChange(nouv);
  }

  function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
    setEditing(true);
    setSaisie(String(valeur));
    e.target.select();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSaisie(e.target.value);
  }

  function handleBlur() {
    setEditing(false);
    const resultat = validerQuantite(saisie, max);
    if (resultat.ok) {
      setErreurLocale(undefined);
      onChange(resultat.valeur);
    } else {
      setErreurLocale(resultat.message);
      setSaisie(String(valeur));
    }
  }

  const bordureEtat = erreur
    ? 'border-2 border-erreur'
    : 'border border-bordure';

  const unites = (valeur * tailleLot).toLocaleString('fr-FR');

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={[
          'flex items-stretch h-[46px] rounded-controle overflow-hidden transition-colors duration-200',
          bordureEtat,
          estDesactive ? 'bg-creme-200 opacity-40 pointer-events-none' : 'bg-blanc',
        ].join(' ')}
      >
        <button
          type="button"
          onClick={decrementer}
          disabled={estDesactive || valeur <= 1}
          className="w-10 flex items-center justify-center text-corps-l text-encre transition-colors duration-200 hover:bg-creme-200 disabled:opacity-30"
          aria-label="Diminuer la quantité"
        >
          –
        </button>
        <input
          type="text"
          inputMode="numeric"
          value={editing ? saisie : lotLabel}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={estDesactive}
          className={[
            'flex-1 text-center text-label font-medium border-x border-bordure bg-transparent focus-visible:outline-none',
            erreur ? 'text-erreur' : 'text-encre',
          ].join(' ')}
          aria-label="Quantité en lots"
        />
        <button
          type="button"
          onClick={incrementer}
          disabled={estDesactive || estMax}
          className="w-10 flex items-center justify-center text-corps-l text-encre transition-colors duration-200 hover:bg-creme-200 disabled:opacity-30"
          aria-label="Augmenter la quantité"
        >
          +
        </button>
      </div>

      {!estDesactive && (
        <span
          className={[
            'text-petit',
            erreur ? 'text-erreur' : estMax ? 'text-alerte' : 'text-encre-secondaire',
          ].join(' ')}
        >
          {erreur
            ? erreur
            : estMax
            ? `${max} max`
            : prixLot
            ? `= ${unites} unités · ${(valeur * prixLot).toFixed(2).replace('.', ',')} € HT`
            : `= ${unites} unités`}
        </span>
      )}
    </div>
  );
}
