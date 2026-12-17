import Link from 'next/link';

interface Segment {
  libelle: string;
  href?: string;
}

interface Props {
  segments: Segment[];
}

export default function FilAriane({ segments }: Props) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className="flex items-center gap-1 text-petit text-encre-secondaire">
        {segments.map((s, i) => {
          const dernier = i === segments.length - 1;
          return (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true">›</span>}
              {dernier || !s.href ? (
                <span aria-current={dernier ? 'page' : undefined}>{s.libelle}</span>
              ) : (
                <Link href={s.href} className="hover:underline transition-colors duration-150">
                  {s.libelle}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
