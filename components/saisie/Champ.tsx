import { useId } from 'react';

interface Props {
  libelle: string;
  erreur?: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  type?: string;
  name?: string;
}

export default function Champ({ libelle, erreur, value, onChange, placeholder, type = 'text', name }: Props) {
  const id = useId();
  const erreurId = `${id}-erreur`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-medium text-encre">
        {libelle}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={e => onChange?.(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!erreur}
        aria-describedby={erreur ? erreurId : undefined}
        className={[
          'h-[50px] px-[14px] py-3 bg-blanc rounded-controle text-corps text-encre',
          'border transition-colors duration-200',
          'focus-visible:outline-none focus-visible:border-2 focus-visible:border-vert-500',
          erreur
            ? 'border-2 border-erreur'
            : 'border-bordure',
        ].join(' ')}
      />
      {erreur && (
        <span id={erreurId} className="text-petit text-erreur">
          {erreur}
        </span>
      )}
    </div>
  );
}
