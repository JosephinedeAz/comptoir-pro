import Link from 'next/link';
import Panier from '../icones/Panier';
import BadgeCompteur from '../feedback/BadgeCompteur';

interface Props { nb: number }

export default function BoutonPanier({ nb }: Props) {
  return (
    <Link
      href="/panier"
      aria-label={`Panier, ${nb} article${nb > 1 ? 's' : ''}`}
      className="relative w-10 h-10 flex items-center justify-center text-encre hover:text-terracotta-700 transition-colors duration-200"
    >
      <Panier size={24} />
      {nb > 0 && (
        <span className="absolute -top-1 -right-1">
          <BadgeCompteur nb={nb} />
        </span>
      )}
    </Link>
  );
}
