'use client';
import { ThemeProvider } from 'next-themes';
import { AppContextProvider } from '@/context/AppContext';
import { ReactNode } from 'react';

// Suppress the React 19 next-themes script tag warning
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  const orig = console.error;
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === 'string' && args[0].includes('Encountered a script tag')) {
      return;
    }
    orig.apply(console, args);
  };
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AppContextProvider>
        {children}
      </AppContextProvider>
    </ThemeProvider>
  );
}
