import Link from 'next/link';
import Bouton from '../boutons/Bouton';

interface Props {
  titre: string;
  description?: string;
  href: string;
  imageUrl?: string;
}

export default function CarteSecteur({ titre, description, href, imageUrl }: Props) {
  return (
    <Link
      href={href}
      className="cs-card group relative flex flex-col w-full rounded-carte overflow-hidden"
      style={{ minHeight: 326, containerType: 'size' }}
    >
      {/* Photo de fond */}
      <div
        className="absolute inset-0 bg-creme-200"
        style={imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
        aria-hidden="true"
      />

      {/* Voile repos (haut → bas) */}
      <div
        className="cs-voile-repos absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(24,16,41,0.6) 0%, rgba(24,16,41,0.1) 50%, rgba(24,16,41,0) 100%)' }}
        aria-hidden="true"
      />

      {/* Voile survol (bas → haut) */}
      <div
        className="cs-voile-survol absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(24,16,41,0.9) 0%, rgba(24,16,41,0.45) 50%, rgba(24,16,41,0.1) 100%)' }}
        aria-hidden="true"
      />

      {/* Contenu — en haut au repos, descend au survol */}
      <div className="cs-contenu relative flex flex-col gap-3 p-6">
        <h3 className="text-titre-02 font-semibold text-blanc">{titre}</h3>

        {description && (
          <p className="cs-secondaire text-corps text-blanc">{description}</p>
        )}

        <div className="cs-secondaire">
          <Bouton variante="01" pleineLargeur fleche>
            Découvrir
          </Bouton>
        </div>
      </div>

      <style>{`
        :root {
          --cs-ease: cubic-bezier(0.22, 1, 0.36, 1);
          --cs-dur: 400ms;
        }

        .cs-voile-repos {
          opacity: 1;
          transition: opacity var(--cs-dur) var(--cs-ease);
        }
        .cs-card:hover .cs-voile-repos {
          opacity: 0;
        }

        .cs-voile-survol {
          opacity: 0;
          transition: opacity var(--cs-dur) var(--cs-ease);
        }
        .cs-card:hover .cs-voile-survol {
          opacity: 1;
        }

        .cs-contenu {
          transform: translateY(0);
          transition: transform var(--cs-dur) var(--cs-ease);
        }
        .cs-card:hover .cs-contenu {
          transform: translateY(calc(100cqh - 48px - 100%));
        }

        .cs-secondaire {
          opacity: 0;
          transform: translateY(8px);
          transition:
            opacity var(--cs-dur) var(--cs-ease) 80ms,
            transform var(--cs-dur) var(--cs-ease) 80ms;
        }
        .cs-card:hover .cs-secondaire {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .cs-voile-repos,
          .cs-voile-survol,
          .cs-contenu,
          .cs-secondaire {
            transition: none !important;
          }
          .cs-contenu {
            transform: none !important;
          }
          .cs-secondaire {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </Link>
  );
}
