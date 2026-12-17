import { useId } from 'react';

interface Props {
  libelle: string;
  checked?: boolean;
  onChange?: (v: boolean) => void;
  name?: string;
  value?: string;
}

export default function CaseACocher({ libelle, checked, onChange, name, value }: Props) {
  const id = useId();

  return (
    <label htmlFor={id} className="flex items-center gap-[10px] cursor-pointer">
      <div className="relative shrink-0 w-[18px] h-[18px]">
        <input
          id={id}
          type="checkbox"
          name={name}
          value={value}
          checked={checked}
          onChange={e => onChange?.(e.target.checked)}
          className="peer sr-only"
        />
        <div className="w-[18px] h-[18px] rounded-controle border-[1.5px] border-bordure bg-blanc transition-colors duration-200 peer-checked:bg-vert-500 peer-checked:border-vert-500 peer-focus-visible:ring-2 peer-focus-visible:ring-vert-500 peer-focus-visible:ring-offset-1" />
        <svg
          className="absolute inset-0 w-full h-full text-blanc opacity-0 peer-checked:opacity-100 transition-opacity duration-200 pointer-events-none"
          viewBox="0 0 18 18" fill="none"
        >
          <path d="M4 9L7.5 12.5L14 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="text-corps text-encre">{libelle}</span>
    </label>
  );
}
