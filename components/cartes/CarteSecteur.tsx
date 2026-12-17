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
      className="group relative flex flex-col justify-start w-full rounded-carte overflow-hidden"
      style={{ minHeight: 326 }}
    >
      {/* Photo de fond */}
      <div
        className="absolute inset-0 bg-creme-200"
        style={imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
        aria-hidden="true"
      />

      {/* Voile dégradé */}
      <div
        className="absolute inset-0 transition-all duration-200"
        style={{
          background: 'linear-gradient(to bottom, rgba(24,16,41,0.6) 0%, rgba(24,16,41,0.1) 50%, rgba(24,16,41,0) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          background: 'linear-gradient(to top, rgba(24,16,41,0.9) 0%, rgba(24,16,41,0.45) 50%, rgba(24,16,41,0.1) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Contenu */}
      <div className="relative flex flex-col gap-3 p-6 h-full transition-all duration-200 group-hover:justify-end">
        <h3 className="text-titre-02 font-semibold text-blanc">{titre}</h3>
        {description && (
          <p className="text-corps text-blanc opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {description}
          </p>
        )}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Bouton variante="01" pleineLargeur fleche>
            Découvrir
          </Bouton>
        </div>
      </div>
    </Link>
  );
}
