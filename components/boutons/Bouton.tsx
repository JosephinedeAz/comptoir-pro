import Link from 'next/link';

type Variante = 'cta' | '01' | '02' | '03';

interface Props {
  variante: Variante;
  children: React.ReactNode;
  href?: string;
  fleche?: boolean;
  disabled?: boolean;
  pleineLargeur?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
}

const styles: Record<Variante, string> = {
  cta: 'bg-terracotta-700 text-blanc border-terracotta-700 hover:bg-blanc hover:text-terracotta-700',
  '01': 'bg-encre text-blanc border-encre hover:bg-creme-200 hover:text-encre',
  '02': 'bg-vert-500 text-blanc border-vert-500 hover:bg-vert-100 hover:text-vert-700 hover:border-vert-700',
  '03': 'px-0 py-1 text-encre hover:text-vert-500 hover:underline aria-[current]:text-encre aria-[current]:underline',
};

const baseBlock =
  'inline-flex items-center justify-center gap-[10px] h-10 px-5 rounded-controle border border-[1.5px] text-bouton font-semibold transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none';

function Fleche({ className }: { className: string }) {
  return (
    <span className={`relative inline-flex items-center overflow-hidden ${className}`}>
      <span className="block h-[1.5px] w-[34px] bg-current transition-all duration-200 group-hover:w-[82px]" />
      <span className="absolute right-0 flex flex-col items-center">
        <span className="block w-[6px] h-[1.5px] bg-current rotate-45 origin-right translate-y-[1px]" />
        <span className="block w-[6px] h-[1.5px] bg-current -rotate-45 origin-right -translate-y-[1px]" />
      </span>
    </span>
  );
}

export default function Bouton({
  variante,
  children,
  href,
  fleche,
  disabled,
  pleineLargeur,
  onClick,
  type = 'button',
  'aria-label': ariaLabel,
}: Props) {
  const is03 = variante === '03';
  const className = [
    'group',
    is03 ? styles['03'] : baseBlock,
    is03 ? '' : styles[variante],
    pleineLargeur ? 'w-full' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {children}
      {fleche && !is03 && <Fleche className="" />}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={className} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
