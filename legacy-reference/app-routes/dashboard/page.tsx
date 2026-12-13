'use client';

import { MOCK_PATRON, MOCK_GIVINGS, MOCK_RECEIPTS, HOMES } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import UpdateCard from '@/components/shared/UpdateCard';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const supportedHomes = HOMES.filter(h => MOCK_PATRON.supportedHomes.includes(h.id));

  const updates = supportedHomes
    .flatMap(home => home.updates.map(u => ({ ...u, homeName: home.name })))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const activeCommitments = MOCK_GIVINGS.filter(g => g.status === 'active').length;
  const totalDonated = MOCK_RECEIPTS
    .filter(r => r.status === 'confirmed')
    .reduce((sum, r) => sum + r.amountClaimed, 0);

  const STATS = [
    {
      label: 'Active Commitments',
      value: String(activeCommitments),
      sub: 'Monthly donations active',
      bg: 'var(--color-secondary-container)',
      textColor: 'var(--color-on-secondary-container)',
      icon: 'calendar_month',
      rotate: '0.5deg',
    },
    {
      label: 'Total Donated',
      value: `LKR ${totalDonated.toLocaleString()}`,
      sub: 'Lifetime contribution',
      bg: 'var(--color-tertiary-container)',
      textColor: 'var(--color-on-tertiary-container)',
      icon: 'payments',
      rotate: '-1deg',
    },
    {
      label: 'Homes Supported',
      value: String(supportedHomes.length),
      sub: `Across ${new Set(supportedHomes.map(h => h.district)).size} districts`,
      bg: 'var(--color-primary-fixed)',
      textColor: 'var(--color-on-primary-fixed)',
      icon: 'favorite',
      rotate: '1.5deg',
    },
  ];

  return (
    <div className="min-h-screen bg-background paper-grain text-on-background flex">
      {/* ─── SIDEBAR ──────────────────────────────────────────────── */}
      <aside
        className="w-64 border-r border-outline-variant/30 hidden md:flex flex-col sticky top-0 h-screen p-6 shrink-0 z-40"
        style={{ background: 'var(--color-surface-container-low)' }}
      >
        {/* Logo */}
        <div className="mb-10">
          <Link href="/" className="font-headline-lg text-primary tracking-tight" style={{ fontSize: '24px', fontWeight: 600 }}>
            BeyondCare
          </Link>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { href: '/dashboard', icon: 'dashboard', label: 'Dashboard', active: true },
            { href: '/homes', icon: 'home', label: 'My Homes', active: false },
            { href: '/dashboard/giving', icon: 'volunteer_activism', label: 'My Giving', active: false },
            { href: '/dashboard/profile', icon: 'person', label: 'Profile', active: false },
          ].map(({ href, icon, label, active }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 font-label-md transition-all relative ${
                active
                  ? 'bg-primary-container text-on-primary-container paper-layer'
                  : 'text-on-surface-variant hover:text-primary transition-colors'
              }`}
              style={{ fontSize: '14px', fontWeight: active ? 700 : 600, borderRadius: active ? '4px' : undefined }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '20px', fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
              >
                {icon}
              </span>
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-dashed border-outline-variant/50">
          <Link
            href="/login"
            className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:text-primary transition-colors font-label-sm"
            style={{ fontSize: '12px', fontWeight: 700 }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>logout</span>
            Sign Out
          </Link>
        </div>
      </aside>

      {/* ─── MAIN ─────────────────────────────────────────────────── */}
      <main
        className="flex-1 w-full max-w-[1200px] px-4 md:px-[48px] py-8 overflow-y-auto"
        style={{ maxWidth: 'none' }}
      >
        {/* Header */}
        <header className="mb-12">
          <h1
            className="font-display-lg text-primary tracking-tight mb-2"
            style={{ fontSize: '48px', lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: 700 }}
          >
            Welcome back, {MOCK_PATRON.name.split(' ')[0]}
          </h1>
          <p className="font-body-lg text-on-surface-variant" style={{ fontSize: '18px', lineHeight: '1.6' }}>
            Here is the latest on the care you're making possible.
          </p>
        </header>

        {/* Sticky Note Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="sticky-note p-6"
              style={{ background: stat.bg, transform: `rotate(${stat.rotate})` }}
            >
              <div className="washi-tape" style={{ transform: `translateX(-50%) rotate(${i % 2 === 0 ? '-2' : '3'}deg)` }} />
              <div className="flex items-start justify-between mb-4">
                <span
                  className="font-label-md uppercase tracking-wider"
                  style={{ color: stat.textColor, fontSize: '12px', fontWeight: 700 }}
                >
                  {stat.label}
                </span>
                <span
                  className="material-symbols-outlined"
                  style={{ color: stat.textColor, opacity: 0.5, fontSize: '22px', fontVariationSettings: "'FILL' 1" }}
                >
                  {stat.icon}
                </span>
              </div>
              <div
                className="font-headline-lg mb-1"
                style={{ color: stat.textColor, fontSize: '28px', lineHeight: '1.2', fontWeight: 600 }}
              >
                {stat.value}
              </div>
              <div className="font-body-md text-sm" style={{ color: stat.textColor, opacity: 0.8, fontSize: '14px' }}>
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </section>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ─── UPDATES (Polaroids) ─────────────────────────────── */}
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6 border-b border-dashed border-outline-variant/50 pb-2">
              <h2 className="font-headline-md text-primary" style={{ fontSize: '24px', fontWeight: 600 }}>Recent Updates</h2>
              <a
                href="#"
                className="font-label-sm text-secondary hover:underline decoration-secondary/60 decoration-wavy transition-all"
                style={{ fontSize: '12px', fontWeight: 700 }}
              >
                View Journal
              </a>
            </div>

            {updates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {updates.slice(0, 4).map((update) => (
                  <UpdateCard key={update.id} update={update} homeName={update.homeName} />
                ))}
              </div>
            ) : (
              <div className="sticky-note p-8 flex flex-col items-center text-center gap-3" style={{ transform: 'rotate(-1deg)' }}>
                <div className="washi-tape" />
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: '40px', color: 'var(--color-secondary)', fontVariationSettings: "'FILL' 1" }}
                >
                  newspaper
                </span>
                <h3 className="font-headline-md text-on-surface" style={{ fontSize: '20px', fontWeight: 600 }}>No updates yet</h3>
                <p className="font-body-md text-on-surface-variant" style={{ fontSize: '16px' }}>
                  Support a home to start receiving private updates.
                </p>
                <Link href="/homes" className="btn-primary px-6 py-2.5 mt-2">
                  Explore Homes
                </Link>
              </div>
            )}
          </section>

          {/* ─── RECEIPTS ─────────────────────────────────────────── */}
          <section className="lg:col-span-1">
            <div className="flex items-center justify-between mb-6 border-b border-dashed border-outline-variant/50 pb-2">
              <h2 className="font-headline-md text-primary" style={{ fontSize: '24px', fontWeight: 600 }}>Recent Receipts</h2>
            </div>

            <div className="bg-surface-container-lowest p-6 paper-layer space-y-2">
              {MOCK_RECEIPTS.slice(0, 4).map((receipt) => (
                <div
                  key={receipt.id}
                  className="flex items-center justify-between p-3 border-b border-outline-variant/20 last:border-0 hover:bg-surface-container-low transition-colors"
                  style={{ borderRadius: '2px' }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ background: 'var(--color-secondary-container)' }}
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ color: 'var(--color-on-secondary-container)', fontSize: '20px', fontVariationSettings: "'FILL' 1" }}
                      >
                        receipt_long
                      </span>
                    </div>
                    <div>
                      <div className="font-label-md text-on-surface" style={{ fontWeight: 600, fontSize: '14px' }}>Monthly Support</div>
                      <div className="font-label-sm text-on-surface-variant" style={{ fontSize: '12px', fontWeight: 700 }}>
                        {new Date(receipt.transferDate).toLocaleDateString('en-LK', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className="font-headline-md text-primary"
                      style={{ fontSize: '16px', fontWeight: 600 }}
                    >
                      LKR {receipt.amountClaimed.toLocaleString()}
                    </div>
                    <span
                      className="inline-block px-2 py-0.5 mt-1 uppercase font-label-sm pencil-shade text-primary"
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        background: receipt.status === 'confirmed' ? 'var(--color-primary-fixed)' : 'var(--color-secondary-fixed)',
                        color: receipt.status === 'confirmed' ? 'var(--color-on-primary-fixed-variant)' : 'var(--color-on-secondary-fixed-variant)',
                        borderRadius: '2px',
                      }}
                    >
                      {receipt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
