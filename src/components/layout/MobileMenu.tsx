'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';

export default function MobileMenu({ user }: { user: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="md:hidden flex items-center">
      <button 
        onClick={() => setIsOpen(true)}
        className="text-primary p-2"
        aria-label="Open menu"
      >
        <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>menu</span>
      </button>

      {mounted && createPortal(
        <AnimatePresence>
          {isOpen && (
            <div className="portal-menu-container" style={{ position: 'relative', zIndex: 9999 }}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100]"
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 bottom-0 w-3/4 max-w-sm bg-surface border-l border-outline-variant z-[101] flex flex-col p-6 shadow-2xl"
              >
                <div className="flex justify-between items-center mb-12">
                  <span className="font-headline-lg text-primary tracking-tight text-2xl">Menu</span>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="text-on-surface p-2 bg-surface-container rounded-full hover:text-error transition-colors"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <nav className="flex flex-col gap-6 font-label-md text-lg">
                  <Link href="/homes" onClick={() => setIsOpen(false)} className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-between">
                    Our Homes
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                  <Link href="/how-it-works" onClick={() => setIsOpen(false)} className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-between">
                    How it Works
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                  
                  <div className="pt-6 border-t border-dashed border-outline-variant mt-4">
                    {user ? (
                      <Link 
                        href="/dashboard" 
                        onClick={() => setIsOpen(false)} 
                        className="bg-primary text-on-primary px-6 py-3 hand-drawn-border font-label-md neon-glow-btn text-center block w-full"
                      >
                        Dashboard
                      </Link>
                    ) : (
                      <Link 
                        href="/login" 
                        onClick={() => setIsOpen(false)} 
                        className="bg-primary text-on-primary px-6 py-3 hand-drawn-border font-label-md neon-glow-btn text-center block w-full"
                      >
                        Sign In
                      </Link>
                    )}
                  </div>
                </nav>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
