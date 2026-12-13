'use client';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HOMES, SRI_LANKA_DISTRICTS } from '@/lib/data';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomeCard from '@/components/shared/HomeCard';

export default function HomesDirectoryPage() {
  const [search, setSearch] = useState('');
  const [district, setDistrict] = useState('All Districts');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filteredHomes = useMemo(() => {
    return HOMES.filter(home => {
      const matchSearch = home.name.toLowerCase().includes(search.toLowerCase()) || home.district.toLowerCase().includes(search.toLowerCase());
      const matchDistrict = district === 'All Districts' || home.district === district;
      const matchVerified = !verifiedOnly || home.verified;
      return matchSearch && matchDistrict && matchVerified;
    });
  }, [search, district, verifiedOnly]);

  return (
    <div className="min-h-screen flex flex-col bg-background paper-grain text-on-background selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      <main className="flex-grow max-w-[1200px] mx-auto w-full px-4 md:px-[48px] py-12">

        {/* Header */}
        <section className="mb-12 text-center relative">
          <div className="inline-block relative">
            <h1
              className="font-display-lg text-primary mb-4 relative z-10"
              style={{ fontSize: '48px', lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: 700 }}
            >
              Discover Care Homes
            </h1>
            {/* Highlight underline */}
            <div
              className="absolute -bottom-2 left-0 w-full"
              style={{ height: '16px', background: 'var(--color-tertiary-container)', opacity: 0.3, transform: 'rotate(-1deg)', zIndex: 0 }}
            />
          </div>
          <p
            className="font-body-lg text-on-surface-variant max-w-2xl mx-auto mt-6"
            style={{ fontSize: '18px', lineHeight: '1.6' }}
          >
            Find a warm, welcoming space that feels like home. Carefully curated for comfort and care.
          </p>
        </section>

        {/* Search & Filters */}
        <section className="mb-12 max-w-4xl mx-auto">
        <div
          className="bg-surface-container-lowest paper-shadow hand-drawn-border flex flex-col md:flex-row gap-6 items-end p-6"
          style={{ transform: 'rotate(0.5deg)', overflow: 'visible', paddingTop: '32px', position: 'relative' }}
        >
            <div className="washi-tape" style={{ left: '20%', transform: 'translateX(-50%) rotate(1deg)' }} />

            {/* Search input */}
            <div className="flex-1 w-full">
              <label className="font-label-sm text-on-surface-variant mb-2 block uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>
                Search Homes
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-0 bottom-2 text-outline" style={{ fontSize: '20px' }}>search</span>
                <input
                  className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary outline-none pl-8 pb-2 font-body-md text-on-surface placeholder:text-outline/70 transition-colors"
                  placeholder="e.g. Colombo, Kandy..."
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ fontSize: '16px' }}
                />
              </div>
            </div>

            {/* District select */}
            <div className="w-full md:w-48">
              <label className="font-label-sm text-on-surface-variant mb-2 block uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>
                District
              </label>
              <select
                className="w-full bg-surface-container-low border-2 border-outline-variant px-3 py-2 font-body-md text-on-surface focus:border-primary outline-none hand-drawn-border"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                style={{ fontSize: '16px' }}
              >
                <option>All Districts</option>
                {SRI_LANKA_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            {/* Verified filter */}
            <div className="w-full md:w-auto">
              <button
                onClick={() => setVerifiedOnly(!verifiedOnly)}
                className={`w-full md:w-auto px-5 py-3 font-label-md transition-all flex items-center gap-2 ${verifiedOnly ? 'bg-primary text-on-primary hand-drawn-border' : 'bg-transparent text-primary hand-drawn-border-dashed hover:bg-primary-fixed/20'}`}
                style={{ fontSize: '14px', fontWeight: 600 }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>verified</span>
                Verified Only
              </button>
            </div>

            {/* Clear filters */}
            {(search || district !== 'All Districts' || verifiedOnly) && (
              <button
                onClick={() => { setSearch(''); setDistrict('All Districts'); setVerifiedOnly(false); }}
                className="p-2 text-outline hover:text-error transition-colors"
                title="Clear Filters"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>close</span>
              </button>
            )}
          </div>
        </section>

        {/* Results count */}
        <div className="mb-8 flex items-center gap-2">
          <p
            className="font-label-sm text-on-surface-variant uppercase tracking-wider"
            style={{ fontSize: '12px', fontWeight: 700 }}
          >
            Showing {filteredHomes.length} home{filteredHomes.length !== 1 ? 's' : ''}
          </p>
          {(search || district !== 'All Districts' || verifiedOnly) && (
            <span
              className="font-label-sm text-secondary uppercase tracking-wider"
              style={{ fontSize: '11px', fontWeight: 700 }}
            >
              (filtered)
            </span>
          )}
        </div>

        {/* Homes Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6" style={{ overflow: 'visible' }}>
          <AnimatePresence>
            {filteredHomes.map((home, i) => (
              <motion.div
                key={home.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <HomeCard home={home} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </section>

        {/* Empty state */}
        {filteredHomes.length === 0 && (
          <div className="text-center py-24 flex flex-col items-center gap-4">
            <div className="sticky-note p-8 inline-flex flex-col items-center gap-3" style={{ transform: 'rotate(-1deg)' }}>
              <div className="washi-tape" />
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '48px', color: 'var(--color-outline)', fontVariationSettings: "'FILL' 0" }}
              >
                search_off
              </span>
              <h3 className="font-headline-md text-on-surface" style={{ fontSize: '24px', fontWeight: 600 }}>
                No homes found
              </h3>
              <p className="font-body-md text-on-surface-variant" style={{ fontSize: '16px' }}>
                Try adjusting your filters or search term.
              </p>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
