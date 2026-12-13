'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileBottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { href: '/homes', icon: 'home', label: 'Homes' },
    { href: '/dashboard/giving', icon: 'volunteer_activism', label: 'Giving' },
    { href: '/dashboard/profile', icon: 'person', label: 'Profile' },
  ];

  return (
    <nav 
      className="md:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant/30 z-50 flex justify-between items-center px-2 py-2 shadow-[0_-4px_24px_rgba(0,0,0,0.4)]"
      style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}
    >
      {navItems.map(({ href, icon, label }) => {
        const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
        
        return (
          <Link 
            key={href} 
            href={href}
            className={`flex flex-col items-center justify-center w-1/4 py-1 rounded-lg transition-colors ${
              isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <div className={`px-4 py-1 rounded-full mb-1 transition-all duration-300 ${isActive ? 'bg-primary-container text-on-primary-container neon-glow-text shadow-[0_0_12px_rgba(57,255,186,0.2)]' : ''}`}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
                {icon}
              </span>
            </div>
            <span className="font-label-sm text-[10px]">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
