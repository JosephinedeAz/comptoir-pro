import type { Metadata } from 'next';
import GardeConnexion from '@/components/compte/GardeConnexion';
import FilAriane from '@/components/navigation/FilAriane';
import CarteProduitCompacte from '@/components/cartes/CarteProduitCompacte';
import Bouton from '@/components/boutons/Bouton';
import { produits, getPrixUnitaire, isStockLimite } from '@/data/produits';

export const metadata: Metadata = {
  title: 'Mon catalogue · Comptoir Pro',
};

const ORDRE_ESSENTIELS = [
  'verre-a-pied-lyon',
  'serviette-ouate',
  'gobelet-bistrot',
  'film-etirable',
  'carafe-bistrot',
  'gant-nitrile-noir-m',
  'assiette-plate-bistro',
];

const essentiels = ORDRE_ESSENTIELS.map(id => produits.find(p => p.id === id)!);

export default function PageMonCatalogue() {
  return (
    <GardeConnexion>
      <div className="mt-8 mb-[88px] flex flex-col gap-8">
        {/* En-tête */}
        <div className="flex flex-col gap-3">
          <FilAriane segments={[
            { libelle: 'Accueil', href: '/espace' },
            { libelle: 'Mon catalogue' },
          ]} />
          <div className="flex items-baseline gap-4">
            <h1 className="text-titre-01 font-semibold text-encre">Mon catalogue</h1>
            <p className="text-corps text-encre-secondaire">Tout le catalogue à vos prix négociés · 2 000 produits</p>
          </div>
        </div>

        {/* Mes essentiels */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-titre-03 font-semibold text-encre-secondaire">Mes essentiels</h2>
            <Bouton variante="03" href="/catalogue?deja-commandes=1">
              Voir tous mes produits déjà commandés
            </Bouton>
          </div>
          <div className="flex gap-4">
            {essentiels.map(p => (
              <CarteProduitCompacte
                key={p.id}
                stock={isStockLimite(p) ? 'limite' : 'ok'}
                nom={p.nom}
                prixLot={p.prixLot}
                prixUnitaire={getPrixUnitaire(p)}
                stockDisponible={p.stock}
                href={`/produit/${p.id}`}
                imageUrl={p.image}
              />
            ))}
          </div>
        </div>
      </div>
    </GardeConnexion>
  );
}
