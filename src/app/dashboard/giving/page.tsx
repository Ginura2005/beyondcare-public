import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

type GivingWithHome = any;

export default async function GivingHistoryPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect('/login');
  }

  // Fetch giving history
  const { data: givings, error } = await supabase
    .from('givings')
    .select(`
      *,
      home:homes(*)
    `)
    .eq('patron_id', user.id)
    .order('started_at', { ascending: false });

  if (error) {
    console.error('Error fetching giving history:', error);
  }

  const activeGivings = (givings as GivingWithHome[] || []).filter(g => g.status === 'active');
  const pastGivings = (givings as GivingWithHome[] || []).filter(g => g.status !== 'active');

  const totalMonthly = activeGivings.reduce((sum, g) => sum + Number(g.amount_lkr), 0);

  return (
    <main className="px-margin-mobile md:px-margin-desktop py-8 md:py-12">
      <header className="mb-12">
        <h1 className="font-display-lg text-primary tracking-tight mb-2 neon-glow-text">My Giving</h1>
        <p className="font-body-lg text-on-surface-variant">Track your impact and manage your active support.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="sticky-note p-6 relative">
          <div className="washi-tape"></div>
          <div className="font-label-md text-on-surface-variant uppercase tracking-wider mb-2">Monthly Impact</div>
          <div className="font-display-lg text-secondary mb-1 text-3xl neon-glow-text">LKR {totalMonthly.toLocaleString()}</div>
          <div className="font-body-sm text-on-surface-variant opacity-80 mt-2">Across {activeGivings.length} active commitments</div>
        </div>
        
        <div className="sticky-note blue p-6 relative" style={{ transform: 'rotate(-1.5deg)' }}>
          <div className="washi-tape" style={{ transform: 'translateX(-50%) rotate(4deg)' }}></div>
          <div className="font-label-md text-on-surface-variant uppercase tracking-wider mb-2">Total Contributions</div>
          <div className="font-display-lg text-tertiary mb-1 text-3xl neon-glow-text">{activeGivings.length + pastGivings.length}</div>
          <div className="font-body-sm text-on-surface-variant opacity-80 mt-2">Lifetime giving records</div>
        </div>
      </div>

      <section className="mb-16">
        <h2 className="font-headline-md text-primary mb-6 border-b border-dashed border-outline-variant pb-2">Active Commitments</h2>
        
        {activeGivings.length > 0 ? (
          <div className="space-y-4">
            {activeGivings.map(giving => (
              <div key={giving.id} className="bg-surface-container-low p-6 hand-drawn-border shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-primary transition-colors">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-label-md text-on-surface-variant">
                      Started {new Date(giving.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-on-surface group-hover:neon-glow-text transition-all">
                    {giving.home?.name || 'General Fund'}
                  </h3>
                  <div className="font-body-sm text-on-surface-variant mt-1 uppercase tracking-wider text-[10px]">
                    {giving.frequency} support
                  </div>
                </div>
                
                <div className="flex flex-col sm:items-end gap-3">
                  <div className="font-headline-md text-primary neon-glow-text">
                    LKR {Number(giving.amount_lkr).toLocaleString()}
                  </div>
                  <button className="text-sm font-label-md text-secondary hover:text-primary transition-all">
                    Manage Support
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-surface-container-low p-10 hand-drawn-border text-center shadow-[0_0_20px_rgba(199,125,255,0.1)]">
            <span className="material-symbols-outlined text-outline-variant text-6xl mb-4 opacity-50">heart_broken</span>
            <p className="font-body-md text-on-surface-variant mb-6 text-lg">You have no active monthly commitments.</p>
            <Link href="/homes" className="bg-primary text-on-primary px-8 py-3 hand-drawn-border font-label-md inline-block neon-glow-btn hover:bg-surface-tint transition-all">
              Find a Home to Support
            </Link>
          </div>
        )}
      </section>

      {pastGivings.length > 0 && (
        <section>
          <h2 className="font-headline-md text-primary mb-6 border-b border-dashed border-outline-variant pb-2">Past Contributions</h2>
          <div className="bg-surface-container-lowest p-6 hand-drawn-border space-y-2 shadow-sm">
            {pastGivings.map(giving => (
              <div key={giving.id} className="flex items-center justify-between p-4 border-b border-outline-variant/50 last:border-0 hover:bg-surface-container-low transition-colors rounded">
                <div>
                  <div className="font-label-md text-on-surface">{giving.home?.name || 'General Fund'}</div>
                  <div className="font-label-sm text-on-surface-variant">
                    {new Date(giving.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-headline-sm text-on-surface">
                    LKR {Number(giving.amount_lkr).toLocaleString()}
                  </div>
                  <span className="inline-block px-2 py-0.5 mt-1 text-[10px] font-bold uppercase tracking-wider rounded bg-surface-container-high text-on-surface-variant">
                    {giving.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
