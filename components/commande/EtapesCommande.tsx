type Etape = 'panier' | 'recapitulatif' | 'confirmation';

interface Props { etape: Etape }

const etapes: { id: Etape; label: string; num: number }[] = [
  { id: 'panier', label: 'Panier', num: 1 },
  { id: 'recapitulatif', label: 'Récapitulatif', num: 2 },
  { id: 'confirmation', label: 'Confirmation', num: 3 },
];

export default function EtapesCommande({ etape }: Props) {
  const actuelIndex = etapes.findIndex(e => e.id === etape);

  return (
    <nav aria-label="Étapes de commande" className="flex items-center gap-3">
      {etapes.map((e, i) => {
        const passe = i < actuelIndex;
        const courant = i === actuelIndex;

        return (
          <div key={e.id} className="flex items-center gap-3">
            <div
              className="flex items-center gap-2"
              aria-current={courant ? 'step' : undefined}
            >
              <span
                className={[
                  'w-6 h-6 rounded-plein flex items-center justify-center text-[13px] font-semibold shrink-0',
                  courant || passe ? 'bg-vert-500 text-blanc' : 'bg-creme-200 text-encre-secondaire',
                ].join(' ')}
              >
                {passe ? '✓' : e.num}
              </span>
              <span
                className={[
                  'text-label font-medium',
                  courant || passe ? 'text-encre' : 'text-encre-secondaire',
                ].join(' ')}
              >
                {e.label}
              </span>
            </div>
            {i < etapes.length - 1 && (
              <span className="w-10 h-px bg-bordure shrink-0" aria-hidden="true" />
            )}
          </div>
        );
      })}
    </nav>
  );
}
