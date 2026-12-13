import { HOMES } from '@/lib/data';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import VerifiedBadge from '@/components/shared/VerifiedBadge';
import ChildCard from '@/components/shared/ChildCard';
import Link from 'next/link';

export function generateStaticParams() {
  return HOMES.map((h) => ({ homeId: h.id }));
}

export default async function HomeDetailPage({ params }: { params: Promise<{ homeId: string }> }) {
  const resolvedParams = await params;
  const home = HOMES.find(h => h.id === resolvedParams.homeId);

  if (!home) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-background paper-grain text-on-background">
      <Navbar />
      <main className="flex-grow max-w-[1200px] mx-auto w-full px-4 md:px-[48px] py-[48px]">

        {/* ─── HEADER BANNER ────────────────────────────────────── */}
        <header
          className="p-8 mb-12 hand-drawn-border paper-shadow relative overflow-hidden"
          style={{ background: 'color-mix(in srgb, var(--color-secondary-fixed) 30%, white)' }}
        >
          {/* Watermark ghost icon */}
          <div className="absolute -right-10 -top-10 pointer-events-none" style={{ opacity: 0.1, transform: 'rotate(12deg)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '200px', fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              {/* Badges */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span
                  className="bg-surface-container-high text-on-surface-variant px-3 py-1 flex items-center gap-1 hand-drawn-border"
                  style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.02em' }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>location_on</span>
                  {home.district}
                </span>
                {home.verified && <VerifiedBadge size="sm" />}
              </div>

              <h1
                className="font-display-lg text-primary mb-2"
                style={{ fontSize: '48px', lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: 700 }}
              >
                {home.name}
              </h1>
              <p className="font-body-lg text-on-surface-variant max-w-2xl" style={{ fontSize: '18px', lineHeight: '1.6' }}>
                {home.story.split('\n')[0]}
              </p>
            </div>

            <div className="flex items-center gap-2 text-secondary font-label-md" style={{ fontWeight: 600, fontSize: '14px' }}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              {home.aggregateStats.totalSupporters} Sponsors
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* ─── MAIN CONTENT ─────────────────────────────────────── */}
          <div className="lg:col-span-8 space-y-12">

            {/* Sticky stat squares */}
            <div className="flex flex-wrap gap-6">
              {[
                { value: home.aggregateStats.childCount, label: 'Children', bg: 'var(--color-secondary-fixed-dim)', color: 'var(--color-secondary)', rotate: '-rotate-1' },
                { value: home.aggregateStats.totalSupporters, label: 'Supporters', bg: 'var(--color-tertiary-fixed-dim)', color: 'var(--color-tertiary)', rotate: 'rotate-2' },
                { value: home.yearEstablished, label: 'Est. Year', bg: 'var(--color-surface-container-high)', color: 'var(--color-primary)', rotate: '-rotate-2' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`p-4 w-32 h-32 flex flex-col items-center justify-center sticky-note-curl paper-shadow relative transform ${stat.rotate}`}
                  style={{ background: stat.bg, marginTop: i === 0 ? 0 : i === 1 ? '16px' : 0 }}
                >
                  <div className="washi-tape" />
                  <span
                    className="font-display-lg mb-1"
                    style={{ fontSize: '36px', lineHeight: '1.1', fontWeight: 700, color: stat.color }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="font-label-sm text-on-surface-variant text-center uppercase tracking-widest"
                    style={{ fontSize: '10px', fontWeight: 700 }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* About / Our Story */}
            <section>
              <h2
                className="font-headline-lg text-primary mb-6 flex items-center gap-2"
                style={{ fontSize: '32px', lineHeight: '1.2', fontWeight: 600 }}
              >
                <span className="material-symbols-outlined text-secondary" style={{ fontSize: '28px' }}>book</span>
                Our Story
              </h2>

              {/* Polaroid image placeholder */}
              <div className="bg-surface p-2 paper-shadow hand-drawn-border mb-6" style={{ transform: 'rotate(0.5deg)' }}>
                <div
                  className="w-full flex items-center justify-center"
                  style={{ height: '320px', background: 'var(--color-surface-container-high)' }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '80px', color: 'var(--color-outline)', opacity: 0.4, fontVariationSettings: "'FILL' 1" }}
                  >
                    photo_camera
                  </span>
                </div>
              </div>

              <div className="space-y-4 font-body-lg text-on-surface-variant" style={{ fontSize: '18px', lineHeight: '1.6', columns: '1' }}>
                {home.story.split('\n').map((para, i) => para.trim() && <p key={i}>{para}</p>)}
              </div>

              <div className="mt-8 pt-8 border-t border-dashed border-outline-variant/30 flex flex-wrap gap-8">
                <div>
                  <h4 className="font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>Established</h4>
                  <p className="font-headline-md text-on-surface" style={{ fontSize: '20px', fontWeight: 600 }}>{home.yearEstablished}</p>
                </div>
                <div>
                  <h4 className="font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>Care Approach</h4>
                  <p className="font-headline-md text-on-surface" style={{ fontSize: '20px', fontWeight: 600 }}>{home.careApproach}</p>
                </div>
              </div>
            </section>

            {/* Children */}
            <section>
              <h2
                className="font-headline-md text-primary mb-6 flex items-center gap-2"
                style={{ fontSize: '24px', lineHeight: '1.3', fontWeight: 600 }}
              >
                <span className="material-symbols-outlined text-tertiary" style={{ fontSize: '24px' }}>face</span>
                Meet the Children
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {home.children.slice(0, 3).map((child, i) => (
                  <ChildCard key={child.id} child={child} homeId={home.id} index={i} />
                ))}
                {/* "View more" card */}
                {home.children.length > 3 && (
                  <div className="bg-surface-container-low flex flex-col items-center justify-center p-4 paper-shadow hand-drawn-border-dashed transform rotate-1 cursor-pointer hover:bg-surface-container transition-colors">
                    <span className="material-symbols-outlined text-primary mb-2" style={{ fontSize: '30px' }}>arrow_forward</span>
                    <span className="font-label-md text-primary text-center" style={{ fontWeight: 600, fontSize: '14px' }}>
                      View {home.children.length - 3} more<br />children
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* Updates — locked */}
            <section className="relative">
              <h2 className="font-headline-md text-primary mb-6" style={{ fontSize: '24px', fontWeight: 600 }}>Recent Updates</h2>
              <div className="relative">
                {/* Blurred content */}
                <div className="opacity-30 blur-sm pointer-events-none select-none">
                  {[1, 2].map(n => (
                    <div key={n} className="bg-surface p-6 hand-drawn-border mb-4">
                      <div className="w-1/3 h-4 bg-surface-container-high rounded mb-4" />
                      <div className="w-full h-3 bg-surface-container-high rounded mb-2" />
                      <div className="w-5/6 h-3 bg-surface-container-high rounded" />
                    </div>
                  ))}
                </div>
                {/* Lock overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
                  <div className="relative mb-5">
                    <div
                      className="absolute inset-0 rounded-full animate-ping"
                      style={{ background: 'var(--color-tertiary-fixed)', animationDuration: '2s' }}
                    />
                    <div
                      className="w-16 h-16 bg-surface rounded-full flex items-center justify-center relative z-10 hand-drawn-border"
                    >
                      <span className="material-symbols-outlined text-primary" style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1" }}>lock</span>
                    </div>
                  </div>
                  <h3 className="font-headline-md text-on-surface mb-2" style={{ fontSize: '20px', fontWeight: 600 }}>Updates are private</h3>
                  <p className="font-body-md text-on-surface-variant mb-6 max-w-xs" style={{ fontSize: '16px' }}>
                    To protect the children's privacy, updates are only visible to verified supporters.
                  </p>
                  <Link href="/signup" className="btn-primary px-8 py-3">
                    Sign in &amp; Support to View
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* ─── SUPPORT SIDEBAR ──────────────────────────────────── */}
          <div className="lg:col-span-4 mt-12 lg:mt-0">
            <div className="sticky top-28 hand-drawn-border paper-shadow relative" style={{ background: '#fdfaf6' }}>
              {/* Legal pad header strip */}
              <div
                className="w-full flex justify-around items-center border-b"
                style={{ height: '32px', background: '#f4ebd0', borderColor: 'rgba(220,80,80,0.15)' }}
              >
                {[0, 1, 2].map(n => (
                  <div key={n} className="w-3 h-3 rounded-full bg-surface-container-high" style={{ boxShadow: 'inset 0 0 4px rgba(0,0,0,0.1)' }} />
                ))}
              </div>

              <div className="p-6 space-y-6 mt-2">
                <div>
                  <h3 className="font-headline-md text-on-surface mb-2" style={{ fontSize: '24px', fontWeight: 600 }}>Become a Sponsor</h3>
                  <p className="font-body-md text-on-surface-variant" style={{ fontSize: '16px', lineHeight: '1.5' }}>
                    Your monthly support provides food, education, and medical care for the children.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    'Monthly updates from the home',
                    'Personalised impact letters',
                    'Visit opportunities (verified)',
                  ].map(item => (
                    <div key={item} className="flex items-center gap-3 border-b border-outline-variant/30 pb-2">
                      <span className="material-symbols-outlined text-secondary" style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                      <span className="font-body-md" style={{ fontSize: '16px' }}>{item}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/dashboard/give/${home.id}`}
                  className="w-full bg-primary text-on-primary font-label-md py-4 hand-drawn-border flex items-center justify-center gap-2 hover:bg-surface-tint transition-colors pencil-shade"
                  style={{ fontSize: '14px', fontWeight: 600 }}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  Sponsor This Home
                </Link>

                <p className="text-center font-label-sm text-on-surface-variant" style={{ fontSize: '12px', fontWeight: 700 }}>
                  Secure, transparent donation.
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
