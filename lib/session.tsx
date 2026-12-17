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

interface SessionContextType {
  connecte: boolean;
  client: ClientDemo | null;
  connecter: () => void;
  deconnecter: () => void;
}

const SessionContext = createContext<SessionContextType>({
  connecte: false,
  client: null,
  connecter: () => {},
  deconnecter: () => {},
});

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [connecte, setConnecte] = useState(false);

  useEffect(() => {
    try {
      setConnecte(localStorage.getItem('cp_connecte') === '1');
    } catch {}
  }, []);

  const connecter = useCallback(() => {
    setConnecte(true);
    try { localStorage.setItem('cp_connecte', '1'); } catch {}
  }, []);

  const deconnecter = useCallback(() => {
    setConnecte(false);
    try { localStorage.removeItem('cp_connecte'); } catch {}
  }, []);

  return (
    <SessionContext.Provider value={{ connecte, client: connecte ? CLIENT_DEMO : null, connecter, deconnecter }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
