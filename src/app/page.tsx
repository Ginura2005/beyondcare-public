import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomeCard from '@/components/shared/HomeCard';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export default async function LandingPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: featuredHomes } = await supabase.from('homes').select('*').limit(3);

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col paper-grain selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      
      <main className="flex-grow">
        {/* ─── Hero Section ────────────────────────────────────────── */}
        <section className="relative w-full min-h-[85vh] md:min-h-[90vh] flex items-center pt-20 pb-16 md:pt-10 md:pb-20 overflow-hidden">
          {/* Radial gradient background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary-container via-background to-background opacity-50 -z-10"></div>
          
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid md:grid-cols-2 gap-12 items-center w-full">
            <div className="space-y-6 md:space-y-8 relative z-10 flex flex-col items-center text-center md:items-start md:text-left">
              {/* Subtle decorative tape */}
              <div className="washi-tape hidden md:block" style={{ top: '-30px', left: '10%' }}></div>
              
              <h1 className="font-display-lg text-primary text-4xl sm:text-5xl md:text-7xl leading-tight neon-glow-text">
                Protecting Childhoods with Care
              </h1>
              <p className="font-body-lg text-on-surface-variant text-base sm:text-lg md:text-xl">
                We bridge the gap between compassionate donors and verified care homes, ensuring every child receives the warmth and support they deserve.
              </p>
              
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4 w-full sm:w-auto">
                <Link href="/homes" className="bg-primary text-on-primary px-8 py-3 hand-drawn-border font-label-md text-lg hover:bg-surface-tint neon-glow-btn text-center">
                  Sponsor a Home
                </Link>
                <Link href="/how-it-works" className="bg-transparent text-primary px-8 py-3 hand-drawn-border-dashed font-label-md text-lg hover:bg-primary-fixed/20 transition-all duration-300 text-center">
                  Learn More
                </Link>
              </div>
            </div>
            
            <div className="relative mx-auto w-[85%] max-w-[320px] md:max-w-sm mt-8 md:mt-0">
              <div className="polaroid rotate-2">
                <div 
                  className="w-full flex items-center justify-center object-cover aspect-square hand-drawn-border-dashed border-outline-variant"
                  style={{ background: 'var(--color-surface-container)' }}
                >
                  <span className="material-symbols-outlined neon-glow-text text-[80px] md:text-[120px]" style={{ color: 'var(--color-secondary)', opacity: 0.8, fontVariationSettings: "'FILL' 1" }}>
                    family_home
                  </span>
                </div>
                <div className="mt-4 text-center font-headline-md text-on-surface opacity-80" style={{ fontSize: '18px', fontFamily: "'Caveat', cursive" }}>
                  Sunrise Haven, 2023
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-tertiary-fixed text-on-tertiary-container p-3 md:p-4 rounded-full w-16 h-16 md:w-24 md:h-24 flex items-center justify-center hand-drawn-border transform -rotate-12">
                <span className="material-symbols-outlined text-2xl md:text-4xl neon-glow-text" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--color-tertiary)' }}>favorite</span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Impact Section (Sticky Notes) ─────────────────────── */}
        <section className="bg-surface-container-low py-24 relative border-y border-outline-variant/30">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-16 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 w-20 h-2 bg-secondary opacity-50 blur-xl"></div>
              <h2 className="font-headline-lg text-on-surface mb-4">Our Growing Family</h2>
              <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">
                Every number represents a life touched, a safe space created, and a future secured.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Note 1 */}
              <div className="sticky-note p-8 pencil-shade flex flex-col items-center text-center mt-6 md:mt-0">
                <div className="washi-tape"></div>
                <span className="material-symbols-outlined mb-4 text-5xl text-secondary neon-glow-text" style={{ fontVariationSettings: "'FILL' 1" }}>child_care</span>
                <div className="font-display-lg text-on-surface mb-2">2,450+</div>
                <div className="font-headline-md text-on-secondary-fixed-variant text-lg">Children Supported</div>
              </div>
              
              {/* Note 2 */}
              <div className="sticky-note blue p-8 pencil-shade flex flex-col items-center text-center mt-6 md:mt-0">
                <div className="washi-tape" style={{ transform: 'translateX(-50%) rotate(4deg)' }}></div>
                <span className="material-symbols-outlined mb-4 text-5xl text-tertiary neon-glow-text" style={{ fontVariationSettings: "'FILL' 1" }}>house</span>
                <div className="font-display-lg text-on-surface mb-2">124</div>
                <div className="font-headline-md text-on-tertiary-fixed-variant text-lg">Verified Homes</div>
              </div>
              
              {/* Note 3 */}
              <div className="sticky-note p-8 pencil-shade flex flex-col items-center text-center mt-6 md:mt-0" style={{ transform: 'rotate(-2deg)' }}>
                <div className="washi-tape" style={{ transform: 'translateX(-50%) rotate(-5deg)' }}></div>
                <span className="material-symbols-outlined mb-4 text-5xl text-secondary neon-glow-text" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
                <div className="font-display-lg text-on-surface mb-2">100%</div>
                <div className="font-headline-md text-on-secondary-fixed-variant text-lg">Donations Directed</div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Framework of Trust ──────────────────────────────────── */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-32">
          <h2 className="font-headline-lg text-on-surface mb-20 text-center">A Framework of Trust</h2>
          
          <div className="relative">
            {/* Connecting dashed line - desktop only */}
            <div className="hidden md:block absolute top-1/2 left-10 right-10 border-t-2 border-dashed border-outline-variant -z-10"></div>
            
            <div className="grid md:grid-cols-3 gap-16 md:gap-12">
              {[
                { icon: 'search', title: '1. Identification', desc: 'We rigorously vet grassroots care homes, ensuring they meet essential standards for safety, nutrition, and emotional care.', color: 'var(--color-primary)' },
                { icon: 'handshake', title: '2. Support', desc: 'Sponsors directly fund specific needs—groceries, education, or infrastructure—through our transparent platform.', color: 'var(--color-secondary)' },
                { icon: 'auto_graph', title: '3. Impact', desc: 'Receive regular, authentic updates in a journal-style format, documenting the tangible difference your support makes.', color: 'var(--color-tertiary)' }
              ].map((step, i) => (
                <div key={step.title} className={`bg-surface p-8 hand-drawn-border text-center relative pencil-shade ${i === 1 ? 'md:-translate-y-4' : ''}`}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface p-3 rounded-full border border-outline-variant" style={{ color: step.color, boxShadow: `0 0 15px ${step.color}40` }}>
                    <span className="material-symbols-outlined text-4xl neon-glow-text">{step.icon}</span>
                  </div>
                  <h3 className="font-headline-md text-on-surface mt-6 mb-4" style={{ color: step.color }}>{step.title}</h3>
                  <p className="font-body-md text-on-surface-variant">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Homes Needing Support ───────────────────────────────── */}
        <section className="bg-surface-container py-24 border-t border-outline-variant/30">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex justify-between items-end mb-12">
              <h2 className="font-headline-lg text-on-surface">Homes Needing Support</h2>
              <Link href="/homes" className="font-label-md text-primary flex items-center gap-1 hover:neon-glow-text transition-all">
                View All <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
            
            <div className="grid md:grid-cols-3 gap-10">
              {featuredHomes?.map((home: any, i: number) => (
                <HomeCard key={home.id} home={home} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
