'use client';

import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { historiqueCommandes, type Commande } from '@/data/commandes';

interface ResultatConfirmation {
  ok: boolean;
  erreur?: string;
  commandeId?: string;
}

interface CommandesContextType {
  commandes: Commande[];
  getCommande: (id: string) => Commande | undefined;
  confirmerCommande: (
    lignes: { produitId: string; quantite: number }[],
    getStock: (id: string) => number,
    decrementer: (lignes: { produitId: string; quantite: number }[]) => void,
    viderPanier: () => void,
  ) => ResultatConfirmation;
}

const CommandesContext = createContext<CommandesContextType>({
  commandes: [],
  getCommande: () => undefined,
  confirmerCommande: () => ({ ok: false, erreur: 'Contexte non initialisé' }),
});

const CLE = 'cp_commandes';
const CLE_NUMERO = 'cp_prochain_numero';
const NUMERO_INITIAL = 123;

function charger(): Commande[] {
  try {
    const raw = sessionStorage.getItem(CLE);
    return raw ? JSON.parse(raw) : historiqueCommandes;
  } catch {
    return historiqueCommandes;
  }
}

function sauvegarder(commandes: Commande[]) {
  try { sessionStorage.setItem(CLE, JSON.stringify(commandes)); } catch {}
}

function lireProchainNumero(): number {
  try {
    const raw = sessionStorage.getItem(CLE_NUMERO);
    return raw ? parseInt(raw) : NUMERO_INITIAL;
  } catch {
    return NUMERO_INITIAL;
  }
}

function sauvegarderNumero(n: number) {
  try { sessionStorage.setItem(CLE_NUMERO, String(n)); } catch {}
}

function formaterNumero(n: number): string {
  return `CP-2026-${String(n).padStart(5, '0')}`;
}

export function CommandesProvider({ children }: { children: React.ReactNode }) {
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const enCours = useRef(false);

  useEffect(() => {
    setCommandes(charger());
  }, []);

  const getCommande = useCallback((id: string) => {
    return commandes.find(c => c.id === id);
  }, [commandes]);

  const confirmerCommande = useCallback((
    lignes: { produitId: string; quantite: number }[],
    getStock: (id: string) => number,
    decrementer: (lignes: { produitId: string; quantite: number }[]) => void,
    viderPanier: () => void,
  ): ResultatConfirmation => {
    if (enCours.current) return { ok: false, erreur: 'Validation déjà en cours.' };
    enCours.current = true;

    try {
      // Vérification du stock pour chaque ligne
      for (const ligne of lignes) {
        const stock = getStock(ligne.produitId);
        if (ligne.quantite > stock) {
          return {
            ok: false,
            erreur: `Stock insuffisant pour l'un des produits. Veuillez mettre à jour votre panier.`,
          };
        }
      }

      const numero = lireProchainNumero();
      const commandeId = formaterNumero(numero);

      // Vérifie qu'on n'a pas déjà enregistré cette commande (double navigation)
      const dejaExistante = commandes.find(c => c.id === commandeId);
      if (dejaExistante) {
        return { ok: true, commandeId };
      }

      const nouvelleCommande: Commande = {
        id: commandeId,
        date: new Date().toLocaleDateString('fr-FR'),
        lignes,
      };

      // Décrémente le stock une seule fois
      decrementer(lignes);

      // Enregistre la commande
      setCommandes(prev => {
        const mise = [...prev, nouvelleCommande];
        sauvegarder(mise);
        return mise;
      });

      sauvegarderNumero(numero + 1);

      // Vide le panier
      viderPanier();

      return { ok: true, commandeId };
    } finally {
      enCours.current = false;
    }
  }, [commandes]);

  return (
    <CommandesContext.Provider value={{ commandes, getCommande, confirmerCommande }}>
      {children}
    </CommandesContext.Provider>
  );
}

export function useCommandes() {
  return useContext(CommandesContext);
}
