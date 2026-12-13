'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Building2, Users, Receipt, Shield, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/homes', icon: Building2, label: 'Homes' },
  { href: '/admin/users', icon: Users, label: 'Users' },
  { href: '/admin/receipts', icon: Receipt, label: 'Receipts' },
  { href: '/admin/moderation', icon: Shield, label: 'Moderation' },
];

export default function AdminSidebar({ children, adminName = "Platform Admin" }: { children: React.ReactNode, adminName?: string }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row w-full font-body-md">
      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-slate-900 text-white z-20 relative">
        <span className="font-black text-lg font-heading">BeyondCare Admin</span>
        <button
          onClick={() => setMobileNavOpen(o => !o)}
          className="p-2 rounded-lg bg-slate-800"
          aria-label="Toggle navigation"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile nav dropdown */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-slate-800 overflow-hidden z-10 relative"
          >
            <nav className="flex flex-col gap-1 p-3">
              {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileNavOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
                    style={
                      isActive
                        ? { background: 'rgba(255,255,255,0.12)', color: 'white' }
                        : { color: 'hsl(210,20%,68%)' }
                    }
                  >
                    <Icon className="w-5 h-5" />
                    {label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="w-64 bg-slate-900 text-white shrink-0 p-6 flex-col hidden md:flex min-h-screen sticky top-0 h-screen overflow-y-auto">
        <div className="mb-10">
          <Link href="/">
            <h2 className="text-xl font-black font-heading text-white hover:text-primary transition-colors">BeyondCare Admin</h2>
          </Link>
          <p className="text-xs text-slate-400 mt-1">Platform Control Centre</p>
        </div>

        <nav className="space-y-1 flex-1">
          {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200"
                style={
                  isActive
                    ? { background: 'rgba(255,255,255,0.12)', color: 'white', borderLeft: '3px solid hsl(205,69%,58%)' }
                    : { color: 'hsl(210,20%,68%)', paddingLeft: '19px' }
                }
              >
                <Icon className="w-5 h-5" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-slate-700 mt-6">
          <p className="text-xs text-slate-500">Logged in as</p>
          <p className="text-sm font-bold text-slate-300 mt-0.5">{adminName}</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50 h-screen relative">
        <div className="p-6 lg:p-10 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
