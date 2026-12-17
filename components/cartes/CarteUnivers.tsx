import Link from 'next/link';
import Image from 'next/image';

interface Props {
  titre: string;
  sousTitre: string;
  href: string;
  imageUrl?: string;
}

export default function CarteUnivers({ titre, sousTitre, href, imageUrl }: Props) {
  return (
    <Link href={href} className="group flex flex-col gap-3">
      <div className="relative w-full h-[220px] rounded-carte overflow-hidden bg-creme-200">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={titre}
            fill
            className="object-cover transition-transform duration-200 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-titre-03 font-semibold text-encre">{titre}</span>
        <span className="text-petit text-encre-secondaire">{sousTitre}</span>
      </div>
      <span className="text-label font-medium text-vert-500 group-hover:underline transition-colors duration-200">
        Voir les articles →
      </span>
    </Link>
  );
}
