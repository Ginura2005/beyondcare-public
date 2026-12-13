'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signout } from '@/app/auth/actions';
import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [displayName, setDisplayName] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('display_name').eq('id', user.id).single();
        if (profile) setDisplayName(profile.display_name);
      }
    }
    loadProfile();
  }, []);

  return (
    <aside className="w-64 border-r border-outline-variant/30 hidden md:flex flex-col sticky top-0 h-screen p-6 bg-surface-container-low shrink-0 z-40 shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
      <div className="mb-10">
        <Link href="/" className="font-headline-lg text-primary tracking-tight hover:neon-glow-text transition-all" style={{ fontSize: '24px' }}>
          BeyondCare
        </Link>
        {displayName && (
          <div className="mt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hand-drawn-border">
              <span className="material-symbols-outlined text-secondary">person</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-on-surface-variant text-[10px] uppercase tracking-wider">Welcome</span>
              <span className="font-label-md text-on-surface line-clamp-1">{displayName}</span>
            </div>
          </div>
        )}
      </div>
      
      <nav className="flex-1 space-y-2">
        {[
          { href: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
          { href: '/homes', icon: 'home', label: 'My Homes' },
          { href: '/dashboard/giving', icon: 'volunteer_activism', label: 'My Giving' },
          { href: '/dashboard/profile', icon: 'person', label: 'Profile' },
        ].map(({ href, icon, label }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href + '/'));
          return (
            <Link 
              key={href} 
              href={href} 
              className={`flex items-center gap-3 px-4 py-3 font-label-md transition-all relative ${
                active 
                  ? 'bg-primary-container text-on-primary-container hand-drawn-border neon-glow-text' 
                  : 'text-on-surface-variant hover:text-primary transition-colors'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}>{icon}</span>
              {label}
            </Link>
          )
        })}
      </nav>
      
      <div className="mt-auto pt-6 border-t border-dashed border-outline-variant/50">
        <button 
          onClick={() => signout()}
          className="flex w-full items-center gap-3 px-4 py-2 text-on-surface-variant hover:text-error transition-colors font-label-sm"
        >
          <span className="material-symbols-outlined text-lg">logout</span>
          Sign Out
        </button>
      </div>
    </aside>
  );
}
