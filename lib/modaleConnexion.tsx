'use client';

import { createContext, useContext, useState } from 'react';

interface ModaleConnexionContextType {
  ouverte: boolean;
  ouvrir: () => void;
  fermer: () => void;
}

const ModaleConnexionContext = createContext<ModaleConnexionContextType>({
  ouverte: false,
  ouvrir: () => {},
  fermer: () => {},
});

export function ModaleConnexionProvider({ children }: { children: React.ReactNode }) {
  const [ouverte, setOuverte] = useState(false);
  return (
    <ModaleConnexionContext.Provider value={{ ouverte, ouvrir: () => setOuverte(true), fermer: () => setOuverte(false) }}>
      {children}
    </ModaleConnexionContext.Provider>
  );
}

export function useModaleConnexion() {
  return useContext(ModaleConnexionContext);
}
