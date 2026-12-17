interface Props {
  poids: 'normal' | 'total';
  libelle: string;
  valeur: string;
}

export default function LigneMontant({ poids, libelle, valeur }: Props) {
  if (poids === 'total') {
    return (
      <div className="flex items-center justify-between">
        <span className="text-[18px] font-semibold text-encre">{libelle}</span>
        <span className="text-prix text-encre">{valeur}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-between">
      <span className="text-corps text-encre-secondaire">{libelle}</span>
      <span className="text-corps text-encre">{valeur}</span>
    </div>
  );
}
