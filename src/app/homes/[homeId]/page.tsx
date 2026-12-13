import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export default async function HomeDetailPage({ params }: { params: Promise<{ homeId: string }> }) {
  const resolvedParams = await params;
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: home, error } = await supabase
    .from('homes')
    .select('*, updates(*)')
    .eq('id', resolvedParams.homeId)
    .single();

  if (!home || error) {
    return (
      <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col paper-grain selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-6">
          <div className="bg-surface-container-low p-10 hand-drawn-border text-center max-w-md shadow-[0_0_30px_rgba(255,107,138,0.2)]">
            <span className="material-symbols-outlined text-error text-6xl mb-4 neon-glow-text">error</span>
            <h1 className="font-headline-lg text-on-surface mb-4 text-2xl">Home Not Found</h1>
            <p className="font-body-md text-on-surface-variant mb-8">We couldn't find the home you're looking for. It may have been removed or the link is incorrect.</p>
            <Link href="/homes" className="bg-primary text-on-primary px-6 py-3 hand-drawn-border font-label-md hover:bg-surface-tint neon-glow-btn">
              Back to Directory
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col paper-grain selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      
      <main className="flex-grow max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-12">
        {/* ─── Header Section ──────────────────────────────────────── */}
        <header className="bg-surface-container-high rounded-xl p-8 mb-12 hand-drawn-border shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative overflow-hidden">
          <div className="absolute -right-10 -top-10 opacity-10 transform rotate-12 pointer-events-none">
            <span className="material-symbols-outlined text-[200px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="bg-surface text-on-surface-variant px-3 py-1 rounded-full font-label-sm flex items-center gap-1 hand-drawn-border text-[10px]">
                  <span className="material-symbols-outlined text-[14px]">location_on</span>
                  {home.district}
                </span>
                
                {home.verified_at && (
                  <span className="bg-tertiary-fixed text-on-tertiary-container px-3 py-1 rounded-full font-label-sm flex items-center gap-1 hand-drawn-border text-[10px]">
                    <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    Verified Partner
                  </span>
                )}
              </div>
              
              <h1 className="font-display-lg text-primary mb-2 neon-glow-text" style={{ fontSize: '48px', lineHeight: '1.1' }}>
                {home.name}
              </h1>
              
              <p className="font-body-lg text-on-surface-variant max-w-2xl" style={{ fontSize: '18px', lineHeight: '1.6' }}>
                {home.story.split('\n')[0]}
              </p>
            </div>
            
            <div className="flex items-center gap-2 text-secondary font-label-md neon-glow-text">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              {home.aggregate_supporter_count} Supporters
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* ─── Main Content Area ─────────────────────────────────── */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Sticky Stats Bar */}
            <div className="flex flex-wrap gap-6 pt-2">
              <div className="sticky-note p-4 w-32 h-32 flex flex-col items-center justify-center transform -rotate-1 relative mt-4 md:mt-0">
                <div className="washi-tape"></div>
                <span className="font-display-lg text-secondary mb-1 neon-glow-text" style={{ fontSize: '48px' }}>{home.aggregate_child_count}</span>
                <span className="font-label-sm text-on-surface-variant text-center uppercase tracking-widest" style={{ fontSize: '12px' }}>Children</span>
              </div>
              
              <div className="sticky-note blue p-4 w-32 h-32 flex flex-col items-center justify-center transform rotate-2 relative mt-4 md:mt-0">
                <div className="washi-tape"></div>
                <span className="font-display-lg text-tertiary mb-1 neon-glow-text" style={{ fontSize: '48px' }}>{home.aggregate_supporter_count}</span>
                <span className="font-label-sm text-on-surface-variant text-center uppercase tracking-widest" style={{ fontSize: '12px' }}>Supporters</span>
              </div>
              
              <div className="bg-surface-container-low border border-outline-variant p-4 w-32 h-32 flex flex-col items-center justify-center sticky-note transform -rotate-2 relative mt-4 md:mt-0">
                <div className="washi-tape"></div>
                <span className="font-display-lg text-primary mb-1 neon-glow-text" style={{ fontSize: '48px' }}>&apos;{home.year_established?.toString().slice(2)}</span>
                <span className="font-label-sm text-on-surface-variant text-center uppercase tracking-widest" style={{ fontSize: '12px' }}>Est. Year</span>
              </div>
            </div>

            {/* About Section */}
            <section>
              <h2 className="font-headline-lg text-primary mb-6 flex items-center gap-2" style={{ fontSize: '32px' }}>
                <span className="material-symbols-outlined text-secondary neon-glow-text">book</span>
                Our Story
              </h2>
              
              <div className="bg-surface p-2 shadow-xl hand-drawn-border transform rotate-[0.5deg] mb-6 relative">
                <div 
                  className="w-full flex items-center justify-center object-cover object-center" 
                  style={{ height: '320px', background: 'var(--color-surface-container-high)' }}
                >
                  <span className="material-symbols-outlined text-outline-variant" style={{ fontSize: '80px', fontVariationSettings: "'FILL' 1" }}>
                    photo_camera
                  </span>
                </div>
              </div>
              
              <div className="space-y-4 font-body-lg text-on-surface-variant columns-1 md:columns-2 gap-8" style={{ fontSize: '18px', lineHeight: '1.6' }}>
                {home.story.split('\n').filter((p: string) => p.trim()).map((para: string, i: number) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              
              <div className="mt-8 pt-8 border-t border-dashed border-outline-variant flex flex-wrap gap-8">
                <div>
                  <h4 className="font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">Established</h4>
                  <p className="font-headline-md text-on-surface" style={{ fontSize: '24px' }}>{home.year_established}</p>
                </div>
                <div>
                  <h4 className="font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">Care Approach</h4>
                  <p className="font-headline-md text-on-surface" style={{ fontSize: '24px' }}>{home.care_approach}</p>
                </div>
              </div>
            </section>

            {/* Updates (Locked) */}
            <section className="relative">
              <h2 className="font-headline-md text-primary mb-6" style={{ fontSize: '24px' }}>Recent Updates</h2>
              
              <div className="relative">
                {/* Blurred Content */}
                <div className="opacity-20 blur-md pointer-events-none select-none">
                  {[1, 2].map(n => (
                    <div key={n} className="bg-surface-container-low p-6 hand-drawn-border mb-4">
                      <div className="w-1/3 h-4 bg-surface-container-highest rounded mb-4" />
                      <div className="w-full h-3 bg-surface-container-highest rounded mb-2" />
                      <div className="w-5/6 h-3 bg-surface-container-highest rounded" />
                    </div>
                  ))}
                </div>
                
                {/* Lock Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
                  <div className="relative mb-5">
                    <div className="absolute inset-0 rounded-full animate-ping bg-tertiary-fixed" style={{ animationDuration: '2s' }} />
                    <div className="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center relative z-10 hand-drawn-border">
                      <span className="material-symbols-outlined text-primary neon-glow-text" style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1" }}>lock</span>
                    </div>
                  </div>
                  <h3 className="font-headline-md text-on-surface mb-2" style={{ fontSize: '24px' }}>Updates are private</h3>
                  <p className="font-body-md text-on-surface-variant mb-6 max-w-xs">
                    To protect the children&apos;s privacy, updates are only visible to verified supporters.
                  </p>
                  <Link href={`/dashboard/give/${home.id}`} className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-md hand-drawn-border neon-glow-btn transition-all">
                    Support to View
                  </Link>
                </div>
              </div>
            </section>

          </div>

          {/* ─── Support Sidebar ───────────────────────────────────── */}
          <div className="lg:col-span-4 mt-12 lg:mt-0">
            <div className="sticky top-28 hand-drawn-border shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative bg-surface-container-low">
              {/* Notebook header strip */}
              <div className="w-full flex justify-around items-center border-b border-outline-variant h-8 bg-surface-container-high">
                {[0, 1, 2].map(n => (
                  <div key={n} className="w-3 h-3 rounded-full bg-background" style={{ boxShadow: 'inset 0 0 4px rgba(0,0,0,0.5)' }} />
                ))}
              </div>
              
              <div className="p-6 space-y-6 mt-2">
                <div>
                  <h3 className="font-headline-md text-primary mb-2 neon-glow-text" style={{ fontSize: '24px' }}>Become a Sponsor</h3>
                  <p className="font-body-md text-on-surface-variant text-sm" style={{ lineHeight: '1.5' }}>
                    Your monthly support provides food, education, and medical care for the children.
                  </p>
                </div>
                
                <ul className="custom-list font-body-md text-on-surface-variant text-sm space-y-2">
                  <li>Monthly updates from the home</li>
                  <li>Moderated home progress updates</li>
                  <li>Protected support references after verification</li>
                </ul>
                
                <Link href={`/dashboard/give/${home.id}`} className="w-full bg-primary text-on-primary font-label-md py-4 hand-drawn-border flex items-center justify-center gap-2 hover:bg-surface-tint transition-all neon-glow-btn mt-6">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  Support This Home
                </Link>
                
                <p className="text-center font-label-sm text-outline-variant text-xs mt-4">
                  Live payments are not enabled in this prototype.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
}
