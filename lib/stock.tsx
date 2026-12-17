'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { produits } from '@/data/produits';

type Stocks = Record<string, number>;

interface StockContextType {
  pret: boolean;
  stockDe: (id: string) => number;
  decrementer: (lignes: { produitId: string; quantite: number }[]) => void;
}

const StockContext = createContext<StockContextType>({
  pret: false,
  stockDe: (id) => produits.find(p => p.id === id)?.stock ?? 0,
  decrementer: () => {},
});

const CLE = 'cp_stock';

function stocksInitiaux(): Stocks {
  return Object.fromEntries(produits.map(p => [p.id, p.stock]));
}

function sauvegarder(stocks: Stocks) {
  try { sessionStorage.setItem(CLE, JSON.stringify(stocks)); } catch {}
}

export function StockProvider({ children }: { children: React.ReactNode }) {
  const [stocks, setStocks] = useState<Stocks>({});
  const [pret, setPret] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CLE);
      const stocksSession: Stocks = raw ? JSON.parse(raw) : {};
      const initial = Object.keys(stocksSession).length > 0 ? stocksSession : stocksInitiaux();
      setStocks(initial);
      if (!raw) sauvegarder(initial);
    } catch {
      setStocks(stocksInitiaux());
    }
    setPret(true);
  }, []);

  const stockDe = useCallback((id: string): number => {
    return stocks[id] ?? produits.find(p => p.id === id)?.stock ?? 0;
  }, [stocks]);

  const decrementer = useCallback((lignes: { produitId: string; quantite: number }[]) => {
    setStocks(prev => {
      const nouv = { ...prev };
      lignes.forEach(({ produitId, quantite }) => {
        nouv[produitId] = Math.max(0, (nouv[produitId] ?? 0) - quantite);
      });
      sauvegarder(nouv);
      return nouv;
    });
  }, []);

  return (
    <StockContext.Provider value={{ pret, stockDe, decrementer }}>
      {children}
    </StockContext.Provider>
  );
}

export function useStock() {
  return useContext(StockContext);
}
