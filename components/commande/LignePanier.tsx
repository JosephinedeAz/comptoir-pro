import SelecteurQuantite from '../saisie/SelecteurQuantite';
import Message from '../feedback/Message';
import Bouton from '../boutons/Bouton';

export interface ProduitLigne {
  id: string;
  nom: string;
  reference: string;
  tailleLot: number;
  prixUnitaireLot: number;
  quantite: number;
  stock: number;
  imageUrl?: string;
  quantiteDemandee?: number;
}

interface Props {
  mode: 'edition' | 'ajustee' | 'lecture';
  produit: ProduitLigne;
  onQuantiteChange?: (id: string, q: number) => void;
  onSupprimer?: (id: string) => void;
}

export default function LignePanier({ mode, produit, onQuantiteChange, onSupprimer }: Props) {
  const total = (produit.prixUnitaireLot * produit.quantite).toFixed(2).replace('.', ',');

  return (
    <div className="w-full border-b border-bordure py-5 flex flex-col gap-3">
      <div className="flex items-center gap-4">
        {/* Vignette */}
        <div
          className="w-16 h-16 rounded-controle bg-creme-200 shrink-0"
          style={produit.imageUrl ? { backgroundImage: `url(${produit.imageUrl})`, backgroundSize: 'cover' } : {}}
          aria-hidden="true"
        />

        {/* Nom + ref */}
        <div className="flex flex-col gap-1 w-[232px] shrink-0">
          <span className="text-[16px] font-medium text-encre">{produit.nom}</span>
          <span className="text-petit text-encre-secondaire">Réf. {produit.reference} · Lot de {produit.tailleLot}</span>
        </div>

        {/* Prix unitaire */}
        <span className="text-corps text-encre-secondaire flex-1">
          {produit.prixUnitaireLot.toFixed(2).replace('.', ',')} € HT / lot
        </span>

        {/* Sélecteur ou quantité texte */}
        <div className="w-48 shrink-0">
          {mode === 'lecture' ? (
            <span className="text-corps text-encre">
              {produit.quantite} lot{produit.quantite > 1 ? 's' : ''} ({produit.quantite * produit.tailleLot} u.)
            </span>
          ) : (
            <SelecteurQuantite
              valeur={produit.quantite}
              max={produit.stock}
              tailleLot={produit.tailleLot}
              etat={mode === 'ajustee' ? 'max' : 'defaut'}
              onChange={q => onQuantiteChange?.(produit.id, q)}
            />
          )}
        </div>

        {/* Total ligne */}
        <span className="text-prix text-encre flex-1 text-right">{total} € HT</span>

        {/* Supprimer */}
        {mode !== 'lecture' && (
          <Bouton variante="03" onClick={() => onSupprimer?.(produit.id)}>
            Supprimer
          </Bouton>
        )}
      </div>

      {mode === 'ajustee' && produit.quantiteDemandee !== undefined && (
        <Message type="alerte">
          Quantité ajustée au stock disponible : {produit.quantite} lots au lieu de {produit.quantiteDemandee} (dernière commande).
        </Message>
      )}
    </div>
  );
}
