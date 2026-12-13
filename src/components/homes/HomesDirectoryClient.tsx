'use client';
import { useState } from 'react';
import HomeCard from '@/components/shared/HomeCard';
import { SRI_LANKA_DISTRICTS, NEED_CATEGORIES } from '@/lib/data';

export default function HomesDirectoryClient({ initialHomes }: { initialHomes: any[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [district, setDistrict] = useState('All');
  const [need, setNeed] = useState('All');
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [homes, setHomes] = useState<any[]>(initialHomes);

  const filteredHomes = homes.filter((home: any) => {
    const matchesSearch = home.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          home.story?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = district === 'All' || home.district === district;
    const matchesNeed = need === 'All' || (home.needs && home.needs.includes(need));
    const matchesVerified = !showVerifiedOnly || home.verified_at;
    return matchesSearch && matchesDistrict && matchesNeed && matchesVerified;
  });

  return (
    <main className="flex-grow max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-12">
      {/* ─── Header Section ──────────────────────────────────────── */}
      <section className="mb-12 text-center relative">
        <div className="inline-block relative">
          <h1 className="font-display-lg text-primary mb-4 relative z-10 neon-glow-text" style={{ fontSize: '48px', lineHeight: '1.1', fontWeight: 700 }}>
            Discover Care Homes
          </h1>
          <div className="absolute -bottom-2 left-0 w-full h-1 bg-secondary opacity-50 blur-sm rounded-full"></div>
        </div>
        <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto mt-4" style={{ fontSize: '18px', lineHeight: '1.6' }}>
          Find a warm, welcoming space that feels like home. Carefully curated for comfort and care.
        </p>
      </section>

      {/* ─── Search & Filters ────────────────────────────────────── */}
      <section className="mb-16 max-w-4xl mx-auto">
        <div className="bg-surface-container-low p-6 pt-10 shadow-lg hand-drawn-border flex flex-col md:flex-row gap-6 items-end relative rotate-[0.5deg]">
          <div className="washi-tape" style={{ left: '20%', transform: 'translateX(-50%) rotate(1deg)' }}></div>
          
          <div className="flex-1 w-full">
            <label className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>
              Search Homes
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-0 bottom-2 text-primary">search</span>
              <input 
                type="text" 
                placeholder="e.g. Sevana, Colombo..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 pl-8 pb-2 font-body-md text-on-surface placeholder:text-outline-variant transition-colors outline-none" 
                style={{ fontSize: '16px' }}
              />
            </div>
          </div>
          
          <div className="w-full md:w-48">
            <label className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>
              District
            </label>
            <select 
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full bg-surface-container-high border-2 border-outline-variant px-3 py-2 font-body-md text-on-surface focus:border-primary focus:ring-0 hand-drawn-border outline-none transition-colors"
            >
              <option value="All">All Districts</option>
              {SRI_LANKA_DISTRICTS.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          
          <div className="w-full md:w-48">
            <label className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-wider" style={{ fontSize: '12px', fontWeight: 700 }}>
              Care Needs
            </label>
            <select 
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              className="w-full bg-surface-container-high border-2 border-outline-variant px-3 py-2 font-body-md text-on-surface focus:border-primary focus:ring-0 hand-drawn-border outline-none transition-colors"
            >
              <option value="All">Any Need</option>
              {NEED_CATEGORIES.map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="mt-4 flex justify-end">
          <label className="flex items-center gap-2 cursor-pointer font-label-md text-on-surface-variant hover:text-primary transition-colors">
            <input 
              type="checkbox" 
              checked={showVerifiedOnly}
              onChange={(e) => setShowVerifiedOnly(e.target.checked)}
              className="w-4 h-4 rounded border-outline-variant bg-surface-container-high text-primary focus:ring-primary focus:ring-offset-background" 
            />
            Show Verified Homes Only
          </label>
        </div>
      </section>

      {/* ─── Homes Grid ──────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-4">
        {filteredHomes.length > 0 ? (
          filteredHomes.map((home, i) => (
            <HomeCard key={home.id} home={home} index={i} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="inline-block p-8 sticky-note pencil-shade transform -rotate-2">
              <div className="washi-tape"></div>
              <span className="material-symbols-outlined text-4xl text-error mb-2 neon-glow-text">search_off</span>
              <h3 className="font-headline-md text-on-surface mb-2" style={{ fontSize: '20px' }}>No homes found</h3>
              <p className="font-body-md text-on-surface-variant" style={{ fontSize: '16px' }}>Try adjusting your search or filters.</p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
