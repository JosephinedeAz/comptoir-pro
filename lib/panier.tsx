'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { validerQuantite } from './quantite';
import { getProduitById } from '@/data/produits';
import { useStock } from './stock';

export interface LignePanier {
  produitId: string;
  quantite: number;
  quantiteDemandee?: number;
}

interface PanierContextType {
  lignes: LignePanier[];
  nbArticles: number;
  totalHT: number;
  ajouter: (produitId: string, quantite: number, quantiteDemandee?: number) => void;
  modifier: (produitId: string, quantite: number) => void;
  retirer: (produitId: string) => void;
  vider: () => void;
}

const PanierContext = createContext<PanierContextType>({
  lignes: [],
  nbArticles: 0,
  totalHT: 0,
  ajouter: () => {},
  modifier: () => {},
  retirer: () => {},
  vider: () => {},
});

const CLE = 'cp_panier';

function charger(): LignePanier[] {
  try {
    const raw = sessionStorage.getItem(CLE);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function sauvegarder(lignes: LignePanier[]) {
  try { sessionStorage.setItem(CLE, JSON.stringify(lignes)); } catch {}
}

function calculerTotal(lignes: LignePanier[]): number {
  return lignes.reduce((acc, l) => {
    const p = getProduitById(l.produitId);
    return acc + (p ? p.prixLot * l.quantite : 0);
  }, 0);
}

export function PanierProvider({ children }: { children: React.ReactNode }) {
  const { stockDe } = useStock();
  const [lignes, setLignes] = useState<LignePanier[]>([]);

  useEffect(() => {
    setLignes(charger());
  }, []);

  function maj(nouvelles: LignePanier[]) {
    setLignes(nouvelles);
    sauvegarder(nouvelles);
  }

  const ajouter = useCallback((produitId: string, quantite: number, quantiteDemandee?: number) => {
    const produit = getProduitById(produitId);
    if (!produit) return;
    const resultat = validerQuantite(String(quantite), stockDe(produitId));
    if (!resultat.ok) return;
    setLignes(prev => {
      const existante = prev.find(l => l.produitId === produitId);
      const nouvelles = existante
        ? prev.map(l => l.produitId === produitId ? { ...l, quantite: l.quantite + resultat.valeur, quantiteDemandee } : l)
        : [...prev, { produitId, quantite: resultat.valeur, quantiteDemandee }];
      sauvegarder(nouvelles);
      return nouvelles;
    });
  }, [stockDe]);

  const modifier = useCallback((produitId: string, quantite: number) => {
    const produit = getProduitById(produitId);
    if (!produit) return;
    const resultat = validerQuantite(String(quantite), stockDe(produitId));
    if (!resultat.ok) return;
    setLignes(prev => {
      const nouvelles = prev.map(l => l.produitId === produitId ? { ...l, quantite: resultat.valeur } : l);
      sauvegarder(nouvelles);
      return nouvelles;
    });
  }, [stockDe]);

  const retirer = useCallback((produitId: string) => {
    setLignes(prev => {
      const nouvelles = prev.filter(l => l.produitId !== produitId);
      sauvegarder(nouvelles);
      return nouvelles;
    });
  }, []);

  const vider = useCallback(() => {
    maj([]);
  }, []);

  return (
    <PanierContext.Provider value={{
      lignes,
      nbArticles: lignes.length,
      totalHT: calculerTotal(lignes),
      ajouter,
      modifier,
      retirer,
      vider,
    }}>
      {children}
    </PanierContext.Provider>
  );
}

export function usePanier() {
  return useContext(PanierContext);
}
