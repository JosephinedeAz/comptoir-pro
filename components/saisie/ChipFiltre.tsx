interface Props {
  libelle: string;
  onRetirer: () => void;
}

export default function ChipFiltre({ libelle, onRetirer }: Props) {
  return (
    <span className="inline-flex items-center gap-2 pl-3 pr-[10px] py-1.5 rounded-plein bg-vert-100">
      <span className="text-label font-medium text-vert-700">{libelle}</span>
      <button
        type="button"
        onClick={onRetirer}
        aria-label={`Retirer le filtre ${libelle}`}
        className="text-vert-700 hover:text-vert-500 transition-colors duration-200 leading-none"
      >
        ✕
      </button>
    </span>
  );
}
