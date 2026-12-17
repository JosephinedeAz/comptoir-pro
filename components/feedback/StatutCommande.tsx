type Statut = 'confirmee' | 'en-preparation' | 'livree';

interface Props { statut: Statut }

const config: Record<Statut, { bg: string; text: string; label: string }> = {
  confirmee: { bg: 'bg-vert-100', text: 'text-vert-700', label: 'Confirmée' },
  'en-preparation': { bg: 'bg-alerte-fond', text: 'text-alerte', label: 'En préparation' },
  livree: { bg: 'bg-succes-fond', text: 'text-succes', label: 'Livrée' },
};

export default function StatutCommande({ statut }: Props) {
  const { bg, text, label } = config[statut];
  return (
    <span className={`inline-flex items-center px-[10px] py-1 rounded-plein text-[13px] font-medium ${bg} ${text}`}>
      {label}
    </span>
  );
}
