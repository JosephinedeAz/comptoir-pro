'use client';

import GardeConnexion from '@/components/compte/GardeConnexion';
import MenuEspaceClient from '@/components/navigation/MenuEspaceClient';
import StatutCommande from '@/components/feedback/StatutCommande';
import Bouton from '@/components/boutons/Bouton';
import Link from 'next/link';
import { useSession } from '@/lib/session';
import { useCommandes } from '@/lib/commandes';
import { getProduitById } from '@/data/produits';
import CarteRaccourci from '@/components/cartes/CarteRaccourci';

function dateCourteFr(date: string): string {
  // "14/12/2026" → "14/12"
  return date.split('/').slice(0, 2).join('/');
}

function totalHT(lignes: { produitId: string; quantite: number }[], montantHT?: number): string {
  if (montantHT !== undefined) return `${montantHT.toFixed(2).replace('.', ',')} € HT`;
  const total = lignes.reduce((acc, l) => {
    const p = getProduitById(l.produitId);
    return acc + (p ? p.prixLot * l.quantite : 0);
  }, 0);
  return `${total.toFixed(2).replace('.', ',')} € HT`;
}

function parseDateFr(date: string): number {
  const [d, m, y] = date.split('/');
  return new Date(`${y}-${m}-${d}`).getTime();
}

function Contenu() {
  const { client } = useSession();
  const { commandes } = useCommandes();

  const commandeEnCours = commandes.length > 0 ? commandes[commandes.length - 1] : null;

  return (
    <div className="col-span-9 min-w-0 flex flex-col gap-6">
      {/* Bienvenue */}
      <div className="flex flex-col gap-1.5">
        <h1 className="text-titre-01 font-semibold text-encre">Bonjour {client?.prenom}</h1>
        <p className="text-corps-l text-encre-secondaire">
          {client?.etablissement} · {client?.ville}
        </p>
      </div>

      {/* Commande en cours */}
      {commandeEnCours && (
        <div className="bg-creme-100 rounded-bloc px-10 py-8 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-titre-03 font-semibold text-encre">Commande en cours</span>
              <StatutCommande statut="confirmee" />
            </div>
            <Bouton variante="03" href={`/espace/commandes/${commandeEnCours.id}`}>
              Voir le détail →
            </Bouton>
          </div>
          <p className="text-corps text-encre-secondaire">
            N° {commandeEnCours.id} · passée le {dateCourteFr(commandeEnCours.date)} · {commandeEnCours.lignes.length} produit{commandeEnCours.lignes.length > 1 ? 's' : ''} · {totalHT(commandeEnCours.lignes)} · livraison prévue le 18/12
          </p>
        </div>
      )}

      {/* Raccourcis */}
      <div className="flex gap-4 items-start">
        <CarteRaccourci
          titre="Commander à nouveau"
          description="Reprendre ma dernière commande, quantités modifiables"
          labelLien="Recommander"
          href="/espace"
        />
        <CarteRaccourci
          titre="Commande express"
          description="Saisir ou coller une liste de références"
          labelLien="Saisir une liste"
          href="#"
        />
        <CarteRaccourci
          titre="Mon commercial"
          description={`${client?.commerciale ?? 'Claire Martin'} · 06 00 00 00 00`}
          labelLien="Contacter"
          href="/espace/commercial"
        />
      </div>

      {/* Dernières commandes */}
      {(() => {
        const dernieres = [...commandes]
          .sort((a, b) => parseDateFr(b.date) - parseDateFr(a.date))
          .slice(0, 3);
        return (
          <div className="bg-creme-100 rounded-bloc px-10 py-8 flex flex-col w-full">
            <div className="flex items-center justify-between pb-3">
              <span className="text-titre-03 font-semibold text-encre">Dernières commandes</span>
              <Link href="/espace/commandes" className="text-bouton font-semibold text-encre hover:opacity-70">
                Voir tout l&apos;historique →
              </Link>
            </div>
            {dernieres.map((c) => (
              <Link
                key={c.id}
                href={`/espace/commandes/${c.id}`}
                className="border-t border-bordure flex gap-6 items-center py-4 hover:opacity-70 transition-opacity"
              >
                <span className="text-label font-medium text-encre w-[220px]">{c.id}</span>
                <span className="text-corps text-encre-secondaire w-[200px]">{c.date}</span>
                <span className="text-corps text-encre w-[200px]">{totalHT(c.lignes, c.montantHT)}</span>
                <StatutCommande statut={c.statut ?? 'confirmee'} />
              </Link>
            ))}
          </div>
        );
      })()}
    </div>
  );
}

export default function PageTableauDeBord() {
  return (
    <GardeConnexion>
      <div className="mt-8 mb-[88px] grid grid-cols-12 gap-6 items-start">
        <div className="col-span-3 min-w-0"><MenuEspaceClient actif="tableau-de-bord" /></div>
        <Contenu />
      </div>
    </GardeConnexion>
  );
}
