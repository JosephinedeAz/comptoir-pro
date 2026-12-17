import Bouton from '@/components/boutons/Bouton';

interface Props {
  titre: string;
  description: string;
  labelLien: string;
  href: string;
}

export default function CarteRaccourci({ titre, description, labelLien, href }: Props) {
  return (
    <div className="bg-blanc border border-bordure rounded-carte p-6 flex flex-col gap-2 flex-1">
      <span className="text-titre-03 font-semibold text-vert-700">{titre}</span>
      <p className="text-corps text-encre-secondaire">{description}</p>
      <Bouton variante="03" href={href}>{labelLien} →</Bouton>
    </div>
  );
}
