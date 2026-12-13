import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import MobileMenu from './MobileMenu';

import Image from 'next/image';

export default async function Navbar() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <header className="bg-background/90 w-full top-0 sticky z-50 border-b border-outline-variant/30 backdrop-blur-xl">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <Image 
            src="/logo.png" 
            alt="BeyondCare Logo" 
            width={40} 
            height={40} 
            className="group-hover:brightness-125 transition-all drop-shadow-md group-hover:neon-glow-btn rounded-full" 
          />
          <span className="font-headline-lg text-primary tracking-tight group-hover:neon-glow-text transition-all" style={{ fontSize: '28px' }}>BeyondCare</span>
        </Link>
        
        <nav className="hidden md:flex gap-8 items-center">
          <Link href="/homes" className="font-label-md text-on-surface-variant hover:text-primary transition-all duration-300 pb-1" style={{ fontSize: '14px' }}>
            Our Homes
          </Link>
          <Link href="/how-it-works" className="font-label-md text-on-surface-variant hover:text-primary transition-all duration-300 pb-1" style={{ fontSize: '14px' }}>
            How it Works
          </Link>
          {user && (
            <Link href="/dashboard" className="font-label-md text-on-surface-variant hover:text-primary transition-all duration-300 pb-1" style={{ fontSize: '14px' }}>
              Dashboard
            </Link>
          )}
        </nav>
        
        <div className="flex items-center gap-4">
          <Link 
            href={user ? "/dashboard" : "/login"} 
            className="hidden md:block bg-primary text-on-primary px-6 py-2 hand-drawn-border font-label-md hover:bg-surface-tint neon-glow-btn transition-all duration-300" 
            style={{ fontSize: '14px' }}
          >
            {user ? 'Dashboard' : 'Sign In'}
          </Link>
          
          <MobileMenu user={user} />
        </div>
      </div>
    </header>
  );
}
