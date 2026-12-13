'use client';
import { HOMES } from '@/lib/data';
import { useAppContext } from '@/context/AppContext';
import Link from 'next/link';
import UpdateCard from '@/components/shared/UpdateCard';

export default function DashboardPage() {
  const { patron, givings, receipts } = useAppContext();

  const supportedHomes = HOMES.filter(h => patron.supportedHomes.includes(h.id));

  const updates = supportedHomes
    .flatMap(home => home.updates.map(u => ({ ...u, homeName: home.name })))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const activeCommitments = givings.filter(g => g.status === 'active').length;
  const totalDonated = receipts
    .filter(r => r.status === 'confirmed')
    .reduce((sum, r) => sum + r.amountClaimed, 0);

  return (
    <main className="px-margin-mobile md:px-margin-desktop py-8 md:py-12">
        <header className="mb-12">
          <h1 className="font-display-lg text-primary tracking-tight mb-2">Welcome back, {patron.name.split(' ')[0]}</h1>
          <p className="font-body-lg text-on-surface-variant">Here is the latest on the care you&apos;re making possible.</p>
        </header>

        {/* Bento Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Stat 1 */}
          <div className="sticky-note p-6 pencil-shade relative">
            <div className="washi-tape"></div>
            <div className="flex items-start justify-between mb-4 mt-2">
              <span className="font-label-md text-on-secondary-fixed-variant uppercase tracking-wider">Active Commitments</span>
              <span className="material-symbols-outlined text-on-secondary-fixed-variant opacity-50 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
            </div>
            <div className="font-display-lg text-secondary mb-1 text-4xl">{activeCommitments}</div>
            <div className="font-body-md text-on-secondary-fixed-variant opacity-80 text-sm">Monthly donations active</div>
          </div>
          
          {/* Stat 2 */}
          <div className="sticky-note blue p-6 pencil-shade relative" style={{ transform: 'rotate(-1.5deg)' }}>
            <div className="washi-tape" style={{ transform: 'translateX(-50%) rotate(4deg)' }}></div>
            <div className="flex items-start justify-between mb-4 mt-2">
              <span className="font-label-md text-on-tertiary-fixed-variant uppercase tracking-wider">Total Donated</span>
              <span className="material-symbols-outlined text-on-tertiary-fixed-variant opacity-50 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
            </div>
            <div className="font-display-lg text-tertiary mb-1 text-3xl">LKR {totalDonated.toLocaleString()}</div>
            <div className="font-body-md text-on-tertiary-fixed-variant opacity-80 text-sm">Lifetime contribution</div>
          </div>
          
          {/* Stat 3 */}
          <div className="sticky-note p-6 pencil-shade relative" style={{ transform: 'rotate(1.5deg)', backgroundColor: 'var(--color-primary-fixed)' }}>
            <div className="washi-tape" style={{ transform: 'translateX(-50%) rotate(-5deg)' }}></div>
            <div className="flex items-start justify-between mb-4 mt-2">
              <span className="font-label-md text-on-primary-fixed-variant uppercase tracking-wider">Homes Supported</span>
              <span className="material-symbols-outlined text-on-primary-fixed-variant opacity-50 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            </div>
            <div className="font-display-lg text-primary mb-1 text-4xl">{supportedHomes.length}</div>
            <div className="font-body-md text-on-primary-fixed-variant opacity-80 text-sm">Across {new Set(supportedHomes.map(h => h.district)).size} districts</div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Updates Area */}
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6 border-b border-dashed border-outline-variant/50 pb-2">
              <h2 className="font-headline-md text-primary">Recent Updates</h2>
              <Link href="#" className="font-label-sm text-secondary hover:underline decoration-secondary/60 decoration-wavy transition-all">
                View Journal
              </Link>
            </div>
            
            {updates.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                {updates.slice(0, 4).map((update) => (
                  <UpdateCard key={update.id} update={update} homeName={update.homeName} />
                ))}
              </div>
            ) : (
              <div className="bg-surface-container-low p-8 hand-drawn-border text-center flex flex-col items-center">
                <span className="material-symbols-outlined text-4xl text-outline mb-2">newspaper</span>
                <h3 className="font-headline-md text-on-surface mb-2">No updates yet</h3>
                <p className="font-body-md text-on-surface-variant">Support a home to start receiving private updates.</p>
                <Link href="/homes" className="mt-4 bg-primary text-on-primary px-6 py-2 hand-drawn-border font-label-md">
                  Explore Homes
                </Link>
              </div>
            )}
          </section>

          {/* Receipts Area */}
          <section className="lg:col-span-1">
            <div className="flex items-center justify-between mb-6 border-b border-dashed border-outline-variant/50 pb-2">
              <h2 className="font-headline-md text-primary">Recent Receipts</h2>
            </div>
            
            <div className="bg-surface-container-lowest p-6 hand-drawn-border paper-shadow space-y-2">
              {receipts.slice(0, 4).map((receipt) => (
                <div key={receipt.id} className="flex items-center justify-between p-3 border-b border-outline-variant/20 last:border-0 hover:bg-surface-container-low transition-colors rounded">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>receipt_long</span>
                    </div>
                    <div>
                      <div className="font-label-md text-on-surface">Monthly Support</div>
                      <div className="font-label-sm text-on-surface-variant">
                        {(() => {
                          const d = new Date(receipt.transferDate);
                          const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                          return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
                        })()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-headline-md text-primary" style={{ fontSize: '16px' }}>
                      LKR {receipt.amountClaimed.toLocaleString()}
                    </div>
                    <span className={`inline-block px-2 py-0.5 mt-1 text-[10px] font-bold uppercase tracking-wider rounded ${receipt.status === 'confirmed' ? 'bg-primary-fixed text-on-primary-fixed-variant' : 'bg-secondary-fixed text-on-secondary-fixed-variant'}`}>
                      {receipt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

      </main>
  );
}
