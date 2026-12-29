'use client';

import { useState, useEffect, useRef } from 'react';
import { produits, getPrixUnitaire } from '@/data/produits';
import { derniereCommande } from '@/data/commandes';
import { usePanier } from '@/lib/panier';
import { useStock } from '@/lib/stock';
import CarteProduit from '@/components/cartes/CarteProduit';
import SelecteurQuantite from '@/components/saisie/SelecteurQuantite';
import Message from '@/components/feedback/Message';
import Bouton from '@/components/boutons/Bouton';
import CommandeExpress from '@/components/sections/CommandeExpress';
import { montant } from '@/lib/format';

const derniereCommandeIds = derniereCommande.lignes.map(l => l.produitId);
const produitsCatalogue = produits.filter(p => p.dejaCommande && !derniereCommandeIds.includes(p.id));

type Ligne = { produitId: string; quantiteDemandee: number; quantite: number; produit: (typeof produits)[0] };

export default function SectionEspace() {
  const { ajouter, vider } = usePanier();
  const { pret, stockDe } = useStock();
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [ajoute, setAjoute] = useState(false);
  const [ajouteIds, setAjouteIds] = useState<Set<string>>(new Set());
  const initialisee = useRef(false);

  useEffect(() => {
    if (!pret || initialisee.current) return;
    initialisee.current = true;
    setLignes(derniereCommande.lignes.map(l => {
      const produit = produits.find(p => p.id === l.produitId)!;
      return {
        produitId: l.produitId,
        quantiteDemandee: l.quantite,
        quantite: Math.min(l.quantite, stockDe(l.produitId)),
        produit,
      };
    }));
  }, [pret, stockDe]);

  const lignesAjustees = lignes.filter(l => l.quantite < l.quantiteDemandee);
  const totalHT = lignes.reduce((acc, l) => acc + l.produit.prixLot * l.quantite, 0);

  function handleQuantiteChange(produitId: string, q: number) {
    setLignes(prev => prev.map(l => l.produitId === produitId ? { ...l, quantite: q } : l));
    setAjoute(false);
  }

  function handleAjouterAuPanier() {
    const toutesValides = lignes.every(l => l.quantite >= 1 && l.quantite <= stockDe(l.produitId));
    if (!toutesValides) return;
    vider();
    lignes.forEach(l => ajouter(l.produitId, l.quantite, l.quantiteDemandee !== l.quantite ? l.quantiteDemandee : undefined));
    setAjoute(true);
  }

  function handleAjouterProduit(id: string, quantite: number) {
    ajouter(id, quantite);
    setAjouteIds(prev => new Set([...prev, id]));
  }

  return (
    <div className="grid grid-cols-12 gap-6 items-stretch">
      {/* Bloc gauche — Mon catalogue */}
      <div className="col-span-7 min-w-0 bg-creme-100 rounded-bloc p-10 flex flex-col gap-6 justify-between">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-titre-03 font-semibold text-encre">Mon catalogue</h2>
          <p className="text-corps text-encre-secondaire">Vos produits habituels et vos prix négociés, réunis au même endroit.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {produitsCatalogue.map(p => (
            <CarteProduit
              key={p.id}
              etat={ajouteIds.has(p.id) ? 'ajoute' : 'defaut'}
              produit={{
                id: p.id,
                nom: p.nom,
                reference: p.ref,
                tailleLot: p.tailleLot,
                prixLot: p.prixLot,
                prixUnitaire: getPrixUnitaire(p),
                stock: p.stock,
                imageUrl: p.image,
              }}
              connecte
              onAjouter={handleAjouterProduit}
            />
          ))}
        </div>

        <Bouton variante="02" href="/mon-catalogue" fleche>
          Voir mon catalogue
        </Bouton>
      </div>

      {/* Bloc droit — Commander à nouveau + emplacement futur */}
      <div className="col-span-5 min-w-0 flex flex-col gap-6">
      <div className="bg-vert-100 rounded-bloc p-10 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-titre-03 font-semibold text-vert-700">Commander à nouveau</h2>
          <span className="text-label font-medium text-encre">Dernière commande du {derniereCommande.date}</span>
        </div>

        <div className="flex flex-col gap-4">
          {lignes.map(l => (
            <div key={l.produitId} className="bg-blanc rounded-carte p-4 flex items-center gap-4">
              <div className="flex flex-col gap-0.5 w-[200px] shrink-0">
                <span className="text-[16px] font-medium text-encre">{l.produit.nom}</span>
                <span className="text-petit text-encre-secondaire">
                  {l.produit.ref} · {l.produit.prixLot.toFixed(2).replace('.', ',')} € HT / lot
                </span>
              </div>
              <div className="flex-1">
                <SelecteurQuantite
                  valeur={l.quantite}
                  max={stockDe(l.produitId)}
                  tailleLot={l.produit.tailleLot}
                  etat={l.quantite >= stockDe(l.produitId) ? 'max' : 'defaut'}
                  onChange={q => handleQuantiteChange(l.produitId, q)}
                />
              </div>
            </div>
          ))}

          {lignesAjustees.length > 0 && (
            <Message type="alerte">
              {lignesAjustees.map(l => (
                <span key={l.produitId}>
                  {l.produit.nom} : {l.produit.stock} en stock, -{l.quantiteDemandee - l.produit.stock} que la dernière commande.
                </span>
              ))}
            </Message>
          )}
        </div>

        <div className="flex items-center gap-5">
          {ajoute ? (
            <button
              type="button"
              className="inline-flex items-center justify-center gap-[10px] h-10 px-5 rounded-controle border border-[1.5px] text-bouton font-semibold bg-vert-100 text-vert-700 border-vert-700 transition-all duration-200"
              disabled
            >
              ✓ Ajouté
            </button>
          ) : (
            <Bouton variante="02" onClick={handleAjouterAuPanier}>
              Ajouter au panier · {montant(totalHT)} HT
            </Bouton>
          )}
          <Bouton variante="03" href={`/espace/commandes/${derniereCommande.id}`}>
            Voir le détail
          </Bouton>
        </div>
      </div>
      <CommandeExpress />
      </div>
    </div>
  );
}
