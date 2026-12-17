import Link from 'next/link';

interface Props {
  taille: 'grande' | 'petite';
  surtitre?: string;
  titre?: string;
  description?: string;
  lien?: string;
  href?: string;
  imageUrl?: string;
}

export default function CarteSelection({
  taille,
  surtitre = 'Sélection de saison',
  titre = 'Prêts pour Noël',
  description = 'Vaisselle de fête, nappage et emballages traiteur pour vos menus de fin d\'année.',
  lien = 'Voir la sélection →',
  href = '#',
  imageUrl,
}: Props) {
  const isGrande = taille === 'grande';

  return (
    <Link
      href={href}
      className={[
        'group relative flex flex-col justify-end rounded-carte overflow-hidden',
        isGrande ? 'w-[600px] h-[600px]' : 'w-[600px] h-[292px]',
      ].join(' ')}
    >
      {/* Fond */}
      <div
        className="absolute inset-0 bg-vert-700"
        style={imageUrl ? { backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
        aria-hidden="true"
      />

      {/* Voile */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(24,16,41,0.7) 0%, rgba(24,16,41,0.15) 60%, rgba(24,16,41,0) 100%)' }}
        aria-hidden="true"
      />

      {/* Contenu */}
      <div
        className={[
          'relative flex flex-col text-blanc',
          isGrande ? 'p-10 gap-[14px]' : 'p-7 gap-[10px]',
        ].join(' ')}
      >
        <span className="self-start px-[10px] py-1 rounded-plein bg-terracotta-700 text-[13px] font-medium text-blanc">
          {surtitre}
        </span>
        <h3 className={isGrande ? 'text-titre-01 font-semibold' : 'text-titre-02 font-semibold'}>
          {titre}
        </h3>
        <p className={isGrande ? 'text-corps-l' : 'text-corps'}>
          {description}
        </p>
        <span className="text-bouton font-semibold">{lien}</span>
      </div>
    </Link>
  );
}
