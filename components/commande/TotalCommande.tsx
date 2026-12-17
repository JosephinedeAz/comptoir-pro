import Bouton from '../boutons/Bouton';
import LigneMontant from './LigneMontant';

interface Props {
  contexte: 'panier' | 'recapitulatif' | 'confirmation';
  sousTotal: number;
  onAction?: () => void;
  enCours?: boolean;
}

export default function TotalCommande({ contexte, sousTotal, onAction, enCours }: Props) {
  const tva = sousTotal * 0.2;
  const ttc = sousTotal + tva;

  function fmt(n: number) {
    return n.toFixed(2).replace('.', ',') + ' €';
  }

  return (
    <div className="w-[400px] bg-blanc border border-bordure rounded-carte p-6 flex flex-col gap-4">
      <h2 className="text-titre-03 font-semibold text-encre">Total de la commande</h2>

      <div className="flex flex-col gap-3">
        <LigneMontant poids="normal" libelle="Sous-total HT" valeur={fmt(sousTotal)} />
        <LigneMontant poids="normal" libelle="Livraison" valeur="Selon vos conditions" />
        <LigneMontant poids="total" libelle="Total HT" valeur={fmt(sousTotal)} />

        {contexte !== 'panier' && (
          <>
            <LigneMontant poids="normal" libelle="TVA 20 %" valeur={fmt(tva)} />
            <LigneMontant poids="total" libelle="Total TTC" valeur={fmt(ttc)} />
          </>
        )}
      </div>

      {contexte === 'panier' && (
        <>
          <Bouton variante="02" fleche pleineLargeur onClick={onAction}>
            Vérifier ma commande
          </Bouton>
          <p className="text-petit text-encre-secondaire">
            Prix HT négociés · conditionnement et stock contrôlés à chaque ligne
          </p>
        </>
      )}

      {contexte === 'recapitulatif' && (
        <>
          <Bouton variante="02" pleineLargeur onClick={onAction} disabled={enCours}>
            {enCours ? 'Validation…' : 'Confirmer la commande'}
          </Bouton>
          <p className="text-petit text-encre-secondaire">
            Stock vérifié une dernière fois au clic · décrémenté une seule fois
          </p>
        </>
      )}
    </div>
  );
}
