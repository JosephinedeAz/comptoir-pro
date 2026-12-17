'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface ClientDemo {
  prenom: string;
  etablissement: string;
  ville: string;
  commerciale: string;
}

const CLIENT_DEMO: ClientDemo = {
  prenom: 'Sophie',
  etablissement: 'Le Bistrot des Halles',
  ville: 'Bordeaux',
  commerciale: 'Claire Martin',
};

const CLE_SESSION = 'cp_connecte';
const ANCIENNES_CLES = ['cp_connecte', 'cp_panier', 'cp_stock', 'cp_commandes'];

interface SessionContextType {
  connecte: boolean;
  pret: boolean;
  client: ClientDemo | null;
  connecter: () => void;
  deconnecter: () => void;
}

const SessionContext = createContext<SessionContextType>({
  connecte: false,
  pret: false,
  client: null,
  connecter: () => {},
  deconnecter: () => {},
});

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [connecte, setConnecte] = useState(false);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    // Nettoie les anciennes clés localStorage laissées par les versions précédentes
    try {
      ANCIENNES_CLES.forEach(cle => localStorage.removeItem(cle));
    } catch {}

    // Lit l'état depuis sessionStorage (onglet courant seulement)
    try {
      setConnecte(sessionStorage.getItem(CLE_SESSION) === '1');
    } catch {}

    setPret(true);
  }, []);

  const connecter = useCallback(() => {
    setConnecte(true);
    try { sessionStorage.setItem(CLE_SESSION, '1'); } catch {}
  }, []);

  const deconnecter = useCallback(() => {
    setConnecte(false);
    try { sessionStorage.removeItem(CLE_SESSION); } catch {}
  }, []);

  return (
    <SessionContext.Provider value={{ connecte, pret, client: connecte ? CLIENT_DEMO : null, connecter, deconnecter }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
