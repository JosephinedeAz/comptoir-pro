'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { produits, getPrixUnitaire } from '@/data/produits';
import { secteurs } from '@/data/secteurs';
import { useSession } from '@/lib/session';
import { usePanier } from '@/lib/panier';
import { useStock } from '@/lib/stock';
import CarteProduit from '@/components/cartes/CarteProduit';
import ChipFiltre from '@/components/saisie/ChipFiltre';
import FilAriane from '@/components/navigation/FilAriane';

type TriOption = 'plus-commandes' | 'prix-asc' | 'prix-desc';

interface Props {
  initialDejaCommandes?: boolean;
}

const CATEGORIES = [
  { id: 'vaisselle', label: 'Vaisselle' },
  { id: 'petit-materiel', label: 'Petit matériel' },
  { id: 'hygiene', label: 'Hygiène' },
  { id: 'emballages', label: 'Emballages' },
];

const CONDITIONNEMENTS = [
  { id: 'petit', label: 'Lot de 6 et moins', test: (n: number) => n <= 6 },
  { id: 'moyen', label: 'Lot de 12', test: (n: number) => n === 12 },
  { id: 'grand', label: 'Lot de 24 et +', test: (n: number) => n >= 24 },
];

function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <div
        className={[
          'w-4 h-4 rounded shrink-0 border flex items-center justify-center transition-colors duration-150',
          checked ? 'bg-vert-500 border-vert-500' : 'bg-blanc border-bordure group-hover:border-vert-500',
        ].join(' ')}
        aria-hidden="true"
      >
        {checked && <span className="text-blanc text-[10px] leading-none font-bold">✓</span>}
      </div>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span className="text-corps text-encre">{label}</span>
    </label>
  );
}

function GroupeFiltres({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-label font-semibold text-encre-secondaire">{titre}</span>
      {children}
    </div>
  );
}

function GroupeAccordeon({ titre, children }: { titre: string; children: React.ReactNode }) {
  const [ouvert, setOuvert] = useState(true);
  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => setOuvert(v => !v)}
        className="flex items-center justify-between text-label font-semibold text-encre-secondaire w-full text-left"
      >
        <span>{titre}</span>
        <span className="text-encre-secondaire text-[10px]">{ouvert ? '▴' : '▾'}</span>
      </button>
      {ouvert && children}
    </div>
  );
}

export default function CatalogueFiltrable({ initialDejaCommandes = false }: Props) {
  const { connecte } = useSession();
  const { ajouter } = usePanier();
  const { stockDe } = useStock();

  // Raccourcis
  const [dejaCommandes, setDejaCommandes] = useState(initialDejaCommandes);
  const [aReapprovisionner, setAReapprovisionner] = useState(false);
  const [aDecouvrir, setADecouvrir] = useState(false);
  const [consommables, setConsommables] = useState(false);
  const [stockLimite, setStockLimite] = useState(false);

  // Filtres
  const [categories, setCategories] = useState<Set<string>>(new Set());
  const [conditionnements, setConditionnements] = useState<Set<string>>(new Set());
  const [enStock, setEnStock] = useState(false);

  const [tri, setTri] = useState<TriOption>('plus-commandes');
  const [ajoutesIds, setAjoutesIds] = useState<Set<string>>(new Set());

  function handleDejaCommandes() {
    const prochain = !dejaCommandes;
    setDejaCommandes(prochain);
    if (prochain) setADecouvrir(false);
  }

  function handleAReapprovisionner() {
    const prochain = !aReapprovisionner;
    setAReapprovisionner(prochain);
    if (prochain) setADecouvrir(false);
  }

  function handleADecouvrir() {
    const prochain = !aDecouvrir;
    setADecouvrir(prochain);
    if (prochain) { setDejaCommandes(false); setAReapprovisionner(false); }
  }

  function toggleCategorie(id: string) {
    setCategories(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }

  function toggleConditionnement(id: string) {
    setConditionnements(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }

  const produitsFiltres = useMemo(() => {
    let r = [...produits];
    if (dejaCommandes) r = r.filter(p => p.dejaCommande);
    if (aReapprovisionner) r = r.filter(p => !!p.rythmeAchat);
    if (aDecouvrir) r = r.filter(p => !p.dejaCommande);
    if (consommables) r = r.filter(p => p.consommable);
    if (stockLimite) r = r.filter(p => { const s = stockDe(p.id); return s >= 1 && s <= 10; });
    if (categories.size > 0) r = r.filter(p => categories.has(p.categorie));
    if (conditionnements.size > 0)
      r = r.filter(p => CONDITIONNEMENTS.filter(c => conditionnements.has(c.id)).some(c => c.test(p.tailleLot)));
    if (enStock) r = r.filter(p => stockDe(p.id) > 0);
    if (tri === 'plus-commandes') r.sort((a, b) => Number(b.dejaCommande) - Number(a.dejaCommande));
    else if (tri === 'prix-asc') r.sort((a, b) => a.prixLot - b.prixLot);
    else r.sort((a, b) => b.prixLot - a.prixLot);
    return r;
  }, [dejaCommandes, aReapprovisionner, aDecouvrir, consommables, stockLimite, categories, conditionnements, enStock, tri, stockDe]);

  function handleAjouter(id: string, quantite: number) {
    ajouter(id, quantite);
    setAjoutesIds(prev => new Set([...prev, id]));
  }

  const chipsActifs: { libelle: string; retirer: () => void }[] = [];
  if (dejaCommandes && connecte) chipsActifs.push({ libelle: 'Déjà commandés', retirer: () => setDejaCommandes(false) });
  if (aReapprovisionner && connecte) chipsActifs.push({ libelle: 'À réapprovisionner', retirer: () => setAReapprovisionner(false) });
  if (aDecouvrir && connecte) chipsActifs.push({ libelle: 'À découvrir', retirer: () => setADecouvrir(false) });
  if (consommables) chipsActifs.push({ libelle: 'Consommables', retirer: () => setConsommables(false) });
  if (stockLimite) chipsActifs.push({ libelle: 'Stock limité', retirer: () => setStockLimite(false) });
  categories.forEach(id => {
    const cat = CATEGORIES.find(c => c.id === id)!;
    chipsActifs.push({ libelle: cat.label, retirer: () => toggleCategorie(id) });
  });
  conditionnements.forEach(id => {
    const cond = CONDITIONNEMENTS.find(c => c.id === id)!;
    chipsActifs.push({ libelle: cond.label, retirer: () => toggleConditionnement(id) });
  });
  if (enStock) chipsActifs.push({ libelle: 'En stock', retirer: () => setEnStock(false) });

  return (
    <div className="flex flex-col gap-8">
      {/* En-tête */}
      <div className="flex flex-col gap-3">
        <FilAriane segments={[
          { libelle: 'Accueil', href: '/espace' },
          { libelle: 'Mon catalogue' },
        ]} />
        <div className="flex items-baseline gap-4">
          <h1 className="text-titre-01 font-semibold text-encre">Mon catalogue</h1>
          <p className="text-corps text-encre-secondaire">
            Tout le catalogue à vos prix négociés · {produitsFiltres.length} produit{produitsFiltres.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Contenu */}
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Panneau filtres */}
        <aside className="col-span-3 min-w-0 flex flex-col gap-5">
          {/* Raccourcis */}
          <div className="flex flex-col gap-3">
            {connecte && (
              <>
                <Checkbox label="Déjà commandés" checked={dejaCommandes} onChange={handleDejaCommandes} />
                <Checkbox label="À réapprovisionner" checked={aReapprovisionner} onChange={handleAReapprovisionner} />
                <Checkbox label="À découvrir" checked={aDecouvrir} onChange={handleADecouvrir} />
              </>
            )}
            <Checkbox label="Consommables" checked={consommables} onChange={() => setConsommables(v => !v)} />
            <Checkbox label="Stock limité" checked={stockLimite} onChange={() => setStockLimite(v => !v)} />
          </div>

          <div className="border-t border-bordure" />

          {/* Secteurs */}
          <GroupeAccordeon titre="Secteurs">
            {secteurs.map(s => (
              <Link
                key={s.id}
                href={`/catalogue/${s.id}`}
                className="text-corps text-encre hover:text-vert-500 hover:underline transition-colors duration-200"
              >
                {s.label}
              </Link>
            ))}
          </GroupeAccordeon>

          <div className="border-t border-bordure" />

          <GroupeFiltres titre="Catégorie">
            {CATEGORIES.map(c => (
              <Checkbox key={c.id} label={c.label} checked={categories.has(c.id)} onChange={() => toggleCategorie(c.id)} />
            ))}
          </GroupeFiltres>

          <div className="border-t border-bordure" />

          <GroupeFiltres titre="Conditionnement">
            {CONDITIONNEMENTS.map(c => (
              <Checkbox key={c.id} label={c.label} checked={conditionnements.has(c.id)} onChange={() => toggleConditionnement(c.id)} />
            ))}
          </GroupeFiltres>

          <div className="border-t border-bordure" />

          <GroupeFiltres titre="Disponibilité">
            <Checkbox label="En stock" checked={enStock} onChange={() => setEnStock(v => !v)} />
          </GroupeFiltres>
        </aside>

        {/* Grille */}
        <div className="col-span-9 min-w-0 flex flex-col gap-5">
          {/* Chips + tri */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-label text-encre-secondaire shrink-0">Filtres actifs :</span>
            {chipsActifs.length === 0 ? (
              <span className="text-label text-encre-secondaire">aucun</span>
            ) : (
              chipsActifs.map(c => (
                <ChipFiltre key={c.libelle} libelle={c.libelle} onRetirer={c.retirer} />
              ))
            )}
            <div className="ml-auto shrink-0">
              <select
                value={tri}
                onChange={e => setTri(e.target.value as TriOption)}
                className="h-9 px-3 rounded-controle border border-bordure bg-blanc text-label text-encre focus-visible:outline-none cursor-pointer"
              >
                <option value="plus-commandes">Les plus commandés</option>
                <option value="prix-asc">Prix croissant</option>
                <option value="prix-desc">Prix décroissant</option>
              </select>
            </div>
          </div>

          {/* Résultats */}
          {produitsFiltres.length === 0 ? (
            <p className="text-corps text-encre-secondaire py-8">
              Aucun produit ne correspond à ces filtres.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {produitsFiltres.map(p => (
                <CarteProduit
                  key={p.id}
                  etat={stockDe(p.id) === 0 ? 'rupture' : ajoutesIds.has(p.id) ? 'ajoute' : 'defaut'}
                  produit={{
                    id: p.id,
                    nom: p.nom,
                    reference: p.ref,
                    tailleLot: p.tailleLot,
                    prixLot: p.prixLot,
                    prixUnitaire: getPrixUnitaire(p),
                    stock: p.stock,
                    imageUrl: p.image,
                    rythmeAchat: aReapprovisionner ? p.rythmeAchat : undefined,
                  }}
                  connecte
                  onAjouter={handleAjouter}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
