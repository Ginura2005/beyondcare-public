import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomeCard from '@/components/shared/HomeCard';
import Link from 'next/link';
import { HOMES } from '@/lib/data';

export default function LandingPage() {
  const featuredHomes = HOMES.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background paper-grain text-on-background selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      <main className="flex-grow">

        {/* ─── HERO ─────────────────────────────────────────────── */}
        <section className="max-w-[1200px] mx-auto px-4 md:px-[48px] py-16 md:py-28 flex flex-col md:flex-row gap-12 md:gap-16 items-center">

          {/* Left — text */}
          <div className="flex-1 space-y-6 min-w-0">
            {/* Decorative washi tape strip — properly positioned via wrapper */}
            <div style={{ position: 'relative', height: '0px', overflow: 'visible' }}>
              <div
                style={{
                  position: 'absolute',
                  top: '-10px',
                  left: '8%',
                  width: '80px',
                  height: '24px',
                  background: 'rgba(255,255,255,0.62)',
                  border: '1px solid rgba(0,0,0,0.05)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  transform: 'rotate(3deg)',
                  zIndex: 1,
                }}
              />
            </div>

            <h1
              className="font-display-lg text-on-surface"
              style={{ fontSize: 'clamp(34px, 5vw, 52px)', lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: 700 }}
            >
              Protecting Childhoods with Care
            </h1>
            <p className="font-body-lg text-on-surface-variant" style={{ fontSize: '18px', lineHeight: '1.7', maxWidth: '480px' }}>
              We bridge the gap between compassionate donors and verified care homes, ensuring every child receives the warmth and support they deserve.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/homes"
                className="btn-primary"
                style={{ fontSize: '15px', padding: '12px 28px' }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>favorite</span>
                Sponsor a Home
              </Link>
              <Link
                href="/how-it-works"
                className="btn-secondary"
                style={{ fontSize: '15px', padding: '12px 28px' }}
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right — polaroid */}
          <div className="flex-1 flex justify-center md:justify-end min-w-0 w-full md:w-auto">
            <div style={{ position: 'relative', maxWidth: '420px', width: '100%' }}>
              {/* Polaroid card */}
              <div
                className="polaroid"
                style={{ transform: 'rotate(2deg)', position: 'relative', zIndex: 2 }}
              >
                <div
                  className="w-full flex items-center justify-center"
                  style={{ height: '340px', background: 'var(--color-secondary-fixed)' }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '100px', color: 'var(--color-secondary)', opacity: 0.35, fontVariationSettings: "'FILL' 1" }}
                  >
                    family_home
                  </span>
                </div>
                <div
                  className="mt-4 text-center"
                  style={{ fontFamily: "'Caveat', cursive", fontSize: '16px', color: 'var(--color-secondary)', opacity: 0.8, fontWeight: 600 }}
                >
                  Sunrise Haven, 2023
                </div>
              </div>

              {/* Decorative heart badge — sits outside polaroid but within the relative wrapper */}
              <div
                className="bg-tertiary-fixed text-on-tertiary-container flex items-center justify-center hand-drawn-border"
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '-20px',
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  transform: 'rotate(-12deg)',
                  zIndex: 3,
                  boxShadow: '2px 4px 12px rgba(74,74,74,0.12)',
                }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: '32px', fontVariationSettings: "'FILL' 1" }}
                >
                  favorite
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── IMPACT STATS (Sticky Notes) ─────────────────────── */}
        <section
          className="py-24"
          style={{ background: 'var(--color-surface-container-low)' }}
        >
          <div className="max-w-[1200px] mx-auto px-4 md:px-[48px]">
            <div className="text-center mb-16">
              <h2
                className="font-headline-lg text-on-surface mb-3"
                style={{ fontSize: '32px', lineHeight: '1.2', fontWeight: 600 }}
              >
                Our Growing Family
              </h2>
              <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto" style={{ fontSize: '16px', lineHeight: '1.5' }}>
                Every number represents a life touched, a safe space created, and a future secured.
              </p>
            </div>

            {/* Sticky notes grid — add top padding to give space for washi tape */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">

              {/* Note 1 — peach */}
              <div
                className="pencil-shade flex flex-col items-center text-center p-8"
                style={{
                  background: 'var(--color-secondary-fixed)',
                  boxShadow: '2px 4px 12px rgba(74,74,74,0.08)',
                  transform: 'rotate(-1deg)',
                  position: 'relative',
                  paddingTop: '36px',
                }}
              >
                <div className="washi-tape" />
                <span
                  className="material-symbols-outlined mb-4"
                  style={{ fontSize: '44px', color: 'var(--color-secondary)', fontVariationSettings: "'FILL' 1" }}
                >
                  child_care
                </span>
                <div
                  className="font-display-lg text-on-secondary-container mb-2"
                  style={{ fontSize: '44px', lineHeight: '1.1', fontWeight: 700, letterSpacing: '-0.02em' }}
                >
                  2,450+
                </div>
                <div
                  className="font-headline-md text-on-secondary-container"
                  style={{ fontSize: '16px', opacity: 0.8, fontWeight: 600 }}
                >
                  Children Supported
                </div>
              </div>

              {/* Note 2 — blue */}
              <div
                className="pencil-shade flex flex-col items-center text-center p-8"
                style={{
                  background: 'var(--color-tertiary-fixed)',
                  boxShadow: '2px 4px 12px rgba(74,74,74,0.08)',
                  transform: 'rotate(1.5deg)',
                  position: 'relative',
                  paddingTop: '36px',
                }}
              >
                <div className="washi-tape" style={{ transform: 'translateX(-50%) rotate(4deg)' }} />
                <span
                  className="material-symbols-outlined mb-4"
                  style={{ fontSize: '44px', color: 'var(--color-tertiary)', fontVariationSettings: "'FILL' 1" }}
                >
                  house
                </span>
                <div
                  className="font-display-lg text-on-tertiary-container mb-2"
                  style={{ fontSize: '44px', lineHeight: '1.1', fontWeight: 700, letterSpacing: '-0.02em' }}
                >
                  124
                </div>
                <div
                  className="font-headline-md text-on-tertiary-container"
                  style={{ fontSize: '16px', opacity: 0.8, fontWeight: 600 }}
                >
                  Verified Homes
                </div>
              </div>

              {/* Note 3 — peach different rotation */}
              <div
                className="pencil-shade flex flex-col items-center text-center p-8"
                style={{
                  background: 'var(--color-secondary-fixed)',
                  boxShadow: '2px 4px 12px rgba(74,74,74,0.08)',
                  transform: 'rotate(-2deg)',
                  position: 'relative',
                  paddingTop: '36px',
                }}
              >
                <div className="washi-tape" style={{ transform: 'translateX(-50%) rotate(-5deg)' }} />
                <span
                  className="material-symbols-outlined mb-4"
                  style={{ fontSize: '44px', color: 'var(--color-secondary)', fontVariationSettings: "'FILL' 1" }}
                >
                  volunteer_activism
                </span>
                <div
                  className="font-display-lg text-on-secondary-container mb-2"
                  style={{ fontSize: '44px', lineHeight: '1.1', fontWeight: 700, letterSpacing: '-0.02em' }}
                >
                  100%
                </div>
                <div
                  className="font-headline-md text-on-secondary-container"
                  style={{ fontSize: '16px', opacity: 0.8, fontWeight: 600 }}
                >
                  Donations Directed
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── FRAMEWORK OF TRUST ──────────────────────────────── */}
        <section className="max-w-[1200px] mx-auto px-4 md:px-[48px] py-24">
          <h2
            className="font-headline-lg text-on-surface mb-20 text-center"
            style={{ fontSize: '32px', lineHeight: '1.2', fontWeight: 600 }}
          >
            A Framework of Trust
          </h2>

          {/* Cards — each has a top-positioned icon circle, so we need pt on the card */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: 'search',
                color: 'var(--color-primary)',
                bg: 'var(--color-primary-fixed)',
                title: '1. Identification',
                desc: 'We rigorously vet grassroots care homes, ensuring they meet essential standards for safety, nutrition, and emotional care.',
              },
              {
                icon: 'handshake',
                color: 'var(--color-secondary)',
                bg: 'var(--color-secondary-fixed)',
                title: '2. Support',
                desc: 'Sponsors directly fund specific needs—groceries, education, or infrastructure—through our transparent platform.',
              },
              {
                icon: 'auto_graph',
                color: 'var(--color-tertiary)',
                bg: 'var(--color-tertiary-fixed)',
                title: '3. Impact',
                desc: 'Receive regular, authentic updates in a journal-style format, documenting the tangible difference your support makes.',
              },
            ].map((step, i) => (
              <div
                key={step.title}
                className="bg-surface hand-drawn-border text-center pencil-shade"
                style={{
                  position: 'relative',
                  paddingTop: '48px',
                  paddingLeft: '28px',
                  paddingRight: '28px',
                  paddingBottom: '28px',
                  marginTop: i === 1 ? '0' : '0',
                }}
              >
                {/* Icon circle floating above card top */}
                <div
                  className="flex items-center justify-center"
                  style={{
                    position: 'absolute',
                    top: '-24px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '48px',
                    height: '48px',
                    background: step.bg,
                    border: `2px solid ${step.color}`,
                    borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px',
                  }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '26px', color: step.color }}
                  >
                    {step.icon}
                  </span>
                </div>

                <h3
                  className="font-headline-md text-on-surface mb-3"
                  style={{ fontSize: '22px', fontWeight: 600 }}
                >
                  {step.title}
                </h3>
                <p
                  className="font-body-md text-on-surface-variant"
                  style={{ fontSize: '15px', lineHeight: '1.6' }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── FEATURED HOMES ──────────────────────────────────── */}
        <section style={{ background: 'var(--color-surface-container-high)', paddingTop: '80px', paddingBottom: '80px' }}>
          <div className="max-w-[1200px] mx-auto px-4 md:px-[48px]">
            <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
              <h2
                className="font-headline-lg text-on-surface"
                style={{ fontSize: '32px', lineHeight: '1.2', fontWeight: 600 }}
              >
                Homes Needing Support
              </h2>
              <Link
                href="/homes"
                className="font-label-md text-primary flex items-center gap-1 hover:underline decoration-secondary/60 decoration-wavy underline-offset-4 transition-all"
                style={{ fontSize: '14px', fontWeight: 600 }}
              >
                View All
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
              </Link>
            </div>

            {/* Cards grid — extra top padding so washi tape on cards doesn't clip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-4">
              {featuredHomes.map((home, i) => (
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
