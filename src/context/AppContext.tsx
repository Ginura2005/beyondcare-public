'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { MOCK_PATRON, MOCK_GIVINGS, MOCK_RECEIPTS, Patron, Giving, Receipt } from '@/lib/data';

interface AppContextType {
  patron: Patron;
  givings: Giving[];
  receipts: Receipt[];
  addReceipt: (receipt: Receipt) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [patron] = useState<Patron>(MOCK_PATRON);
  const [givings] = useState<Giving[]>(MOCK_GIVINGS);
  const [receipts, setReceipts] = useState<Receipt[]>(MOCK_RECEIPTS);

  const addReceipt = (receipt: Receipt) => {
    setReceipts(prev => [receipt, ...prev]);
  };

  return (
    <AppContext.Provider value={{ patron, givings, receipts, addReceipt }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
}
