'use client';

import { useState, useRef } from 'react';
import { produits } from '@/data/produits';
import { validerQuantite } from '@/lib/quantite';
import { usePanier } from '@/lib/panier';
import { useStock } from '@/lib/stock';
import SelecteurQuantite from '@/components/saisie/SelecteurQuantite';
import Bouton from '@/components/boutons/Bouton';
import Message from '@/components/feedback/Message';

interface LigneResolue {
  cle: string;
  produitId: string | null;
  nom: string;
  quantite: number;
  erreur: string | null;
}

function parseLignes(texte: string): Map<string, number> {
  const acc = new Map<string, number>();
  for (const ligne of texte.split('\n')) {
    const t = ligne.trim();
    if (!t) continue;
    const match = t.match(/^([A-Za-z0-9\-]+)[,;\s\/]+(\d+(?:[.,]\d+)?)$/);
    if (!match) continue;
    const ref = match[1].toUpperCase();
    const qty = parseFloat(match[2].replace(',', '.'));
    acc.set(ref, (acc.get(ref) ?? 0) + qty);
  }
  return acc;
}

export default function CommandeExpress() {
  const { lignes: lignesPanier, ajouter } = usePanier();
  const { stockDe } = useStock();
  const [texte, setTexte] = useState('');
  const [etape, setEtape] = useState<'saisie' | 'liste'>('saisie');
  const [lignes, setLignes] = useState<LigneResolue[]>([]);
  const [succes, setSucces] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function resoudreMap(map: Map<string, number>): LigneResolue[] {
    return Array.from(map.entries()).map(([ref, qty]) => {
      const produit = produits.find(p => p.ref.toUpperCase() === ref);
      if (!produit) {
        return { cle: ref, produitId: null, nom: ref, quantite: qty, erreur: 'inconnue' };
      }
      const auPanier = lignesPanier.find(l => l.produitId === produit.id)?.quantite ?? 0;
      const stockRestant = Math.max(0, stockDe(produit.id) - auPanier);
      const resultat = validerQuantite(String(qty), stockRestant);
      return {
        cle: ref,
        produitId: produit.id,
        nom: produit.nom,
        quantite: qty,
        erreur: resultat.ok ? null : resultat.message,
      };
    });
  }

  function handleImporter() {
    if (!texte.trim()) return;
    setLignes(resoudreMap(parseLignes(texte)));
    setEtape('liste');
    setSucces(false);
  }

  function handleFichier(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const contenu = ev.target?.result as string;
      setTexte(contenu);
      setLignes(resoudreMap(parseLignes(contenu)));
      setEtape('liste');
      setSucces(false);
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function handleQuantiteChange(cle: string, q: number) {
    setLignes(prev => prev.map(l => {
      if (l.cle !== cle || !l.produitId) return l;
      const auPanier = lignesPanier.find(lp => lp.produitId === l.produitId)?.quantite ?? 0;
      const stockRestant = Math.max(0, stockDe(l.produitId) - auPanier);
      const resultat = validerQuantite(String(q), stockRestant);
      return { ...l, quantite: q, erreur: resultat.ok ? null : resultat.message };
    }));
    setSucces(false);
  }

  function handleSupprimer(cle: string) {
    setLignes(prev => prev.filter(l => l.cle !== cle));
  }

  function handleAjouter() {
    const valides = lignes.filter(l => l.erreur === null && l.produitId !== null);
    if (valides.length === 0) return;
    valides.forEach(l => ajouter(l.produitId!, l.quantite));
    setLignes(prev => prev.filter(l => l.erreur !== null || l.produitId === null));
    setSucces(true);
  }

  const nbValides = lignes.filter(l => l.erreur === null && l.produitId !== null).length;

  return (
    <div id="commande-express" className="bg-creme-100 rounded-bloc p-10 flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-titre-03 font-semibold text-encre">Commande express</h2>
        <p className="text-corps text-encre-secondaire">
          Collez vos références et quantités, ou importez un fichier.
        </p>
      </div>

      {etape === 'saisie' && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-label font-medium text-encre">
              Une ligne par produit : référence, quantité en lots
            </label>
            <textarea
              value={texte}
              onChange={e => setTexte(e.target.value)}
              placeholder={"CP-0142 2\nCP-0871 10"}
              style={{ height: 120 }}
              className="w-full resize-none rounded-controle border border-bordure bg-blanc px-3 py-2.5 text-corps text-encre placeholder:text-encre-secondaire focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vert-500"
            />
          </div>
          <div className="flex items-center gap-4">
            <Bouton variante="02" onClick={handleImporter} disabled={!texte.trim()}>
              Importer la liste
            </Bouton>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="text-label font-medium text-vert-700 underline hover:opacity-80 transition-opacity duration-200"
            >
              ou importer un fichier .csv
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,.txt"
              className="hidden"
              onChange={handleFichier}
            />
          </div>
        </div>
      )}

      {etape === 'liste' && (
        <div className="flex flex-col gap-4">
          {succes && (
            <Message type="succes">Lignes ajoutées au panier.</Message>
          )}

          {lignes.length > 0 && (
            <div className="flex flex-col gap-3">
              {lignes.map(l => {
                const produit = l.produitId ? produits.find(p => p.id === l.produitId) : null;
                const auPanier = l.produitId
                  ? (lignesPanier.find(lp => lp.produitId === l.produitId)?.quantite ?? 0)
                  : 0;
                const stockRestant = l.produitId
                  ? Math.max(0, stockDe(l.produitId) - auPanier)
                  : 0;

                return (
                  <div key={l.cle} className="bg-blanc rounded-carte p-4 flex items-start gap-4">
                    <div className="flex flex-col gap-0.5 w-[200px] shrink-0">
                      <span className={['text-label font-medium', l.produitId ? 'text-encre' : 'text-erreur'].join(' ')}>
                        {l.produitId ? l.nom : 'Référence inconnue'}
                      </span>
                      <span className="text-petit text-encre-secondaire">{l.cle}</span>
                    </div>

                    {l.produitId && produit ? (
                      <div className="flex-1">
                        <SelecteurQuantite
                          valeur={l.quantite}
                          max={stockRestant}
                          tailleLot={produit.tailleLot}
                          etat={l.erreur ? 'erreur' : 'defaut'}
                          message={l.erreur ?? undefined}
                          onChange={q => handleQuantiteChange(l.cle, q)}
                        />
                      </div>
                    ) : (
                      <div className="flex-1" />
                    )}

                    <button
                      type="button"
                      onClick={() => handleSupprimer(l.cle)}
                      className="text-petit text-encre-secondaire underline hover:text-erreur transition-colors duration-200 mt-1 shrink-0"
                    >
                      Supprimer
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-4">
            <Bouton variante="02" onClick={handleAjouter} disabled={nbValides === 0}>
              Ajouter les lignes valides au panier ({nbValides})
            </Bouton>
            <button
              type="button"
              onClick={() => { setEtape('saisie'); setSucces(false); }}
              className="text-label font-medium text-vert-700 underline hover:opacity-80 transition-opacity duration-200"
            >
              Modifier la liste
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
