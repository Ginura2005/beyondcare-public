import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

export default function HowItWorksPage() {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col paper-grain selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero */}
        <section className="py-24 relative overflow-hidden border-b border-outline-variant/30">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-surface-container-high via-background to-background opacity-50 -z-10"></div>
          
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
            <div className="inline-block relative mb-6">
              <span className="font-headline-md text-secondary" style={{ fontSize: '20px', fontFamily: "'Caveat', cursive" }}>
                Clear and transparent
              </span>
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-secondary opacity-50 blur-sm rounded-full"></div>
            </div>
            
            <h1 className="font-display-lg text-primary text-5xl md:text-6xl mb-6 neon-glow-text">
              How BeyondCare Works
            </h1>
            
            <p className="font-body-lg text-on-surface-variant text-lg md:text-xl max-w-3xl mx-auto">
              We connect supporters directly with verified children's homes in Sri Lanka, prioritizing privacy and ensuring 100% of funds go where they are needed.
            </p>
          </div>
        </section>

        {/* For Supporters */}
        <section className="py-24">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <h2 className="font-headline-lg text-on-surface text-center mb-16 text-3xl">The Journey for Supporters</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {[
                { title: '1. Browse', desc: 'Find verified homes based on location or specific needs.' },
                { title: '2. Choose', desc: 'Support a home or, after deeper verification, select a protected child support reference.' },
                { title: '3. Commit', desc: 'Pledge a one-time or recurring amount (e.g. LKR 2,500/month).' },
                { title: '4. Transfer', desc: 'Use the approved payment route for the home once live payments are enabled.' },
                { title: '5. Verify', desc: 'Upload your receipt. We confirm it, and you get access to private updates.' }
              ].map((step, i) => (
                <div key={i} className="text-center relative">
                  <div className="w-16 h-16 rounded-full bg-surface border-2 border-primary text-primary font-display-lg text-2xl flex items-center justify-center mx-auto mb-6 relative z-10 shadow-[0_0_15px_rgba(57,255,186,0.3)]">
                    {i + 1}
                  </div>
                  {i < 4 && <div className="hidden md:block absolute top-8 left-1/2 w-full border-t-2 border-dashed border-outline-variant -z-0" />}
                  <h3 className="font-headline-md text-on-surface mb-3 text-xl">{step.title}</h3>
                  <p className="font-body-md text-on-surface-variant text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <Link href="/homes" className="bg-primary text-on-primary px-8 py-3 hand-drawn-border font-label-md text-lg hover:bg-surface-tint neon-glow-btn inline-block">
                Start Your Journey
              </Link>
            </div>
          </div>
        </section>

        {/* Privacy Levels Table */}
        <section className="py-24 bg-surface-container-low border-t border-outline-variant/30 relative">
          <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-surface border-2 border-secondary mb-6 relative shadow-[0_0_20px_rgba(199,125,255,0.2)]">
                <span className="material-symbols-outlined text-4xl text-secondary neon-glow-text" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
              </div>
              <h2 className="font-headline-lg text-on-surface mb-4 text-3xl">Privacy by Design</h2>
              <p className="font-body-md text-on-surface-variant text-lg">We rigorously protect the identities of vulnerable children.</p>
            </div>
            
            <div className="polaroid overflow-hidden p-1 pb-1">
              <table className="w-full text-left border-collapse bg-surface-container rounded-lg overflow-hidden">
                <thead>
                  <tr className="border-b border-outline-variant">
                    <th className="p-5 font-headline-md text-on-surface-variant uppercase tracking-wider text-sm">User Role</th>
                    <th className="p-5 font-headline-md text-on-surface-variant uppercase tracking-wider text-sm">What they can see</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/50">
                  <tr className="hover:bg-surface transition-colors">
                    <td className="p-5 font-label-md text-on-surface flex items-center gap-3">
                      <span className="material-symbols-outlined text-outline-variant">visibility</span> Public Visitor
                    </td>
                    <td className="p-5 text-on-surface-variant text-sm leading-relaxed">Home names, district, verification status, and aggregate care information. No child profiles.</td>
                  </tr>
                  <tr className="hover:bg-surface transition-colors">
                    <td className="p-5 font-label-md text-on-surface flex items-center gap-3">
                      <span className="material-symbols-outlined text-outline-variant">person</span> Registered Patron
                    </td>
                    <td className="p-5 text-on-surface-variant text-sm leading-relaxed">The public view plus the ability to begin a home-level contribution.</td>
                  </tr>
                  <tr className="hover:bg-surface transition-colors bg-primary-container/30">
                    <td className="p-5 font-label-md text-primary flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary neon-glow-text" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span> Verified Supporter
                    </td>
                    <td className="p-5 text-on-primary-container text-sm leading-relaxed font-medium">Private, moderated home updates and protected support references. No names, photos, messaging, or location details.</td>
                  </tr>
                  <tr className="hover:bg-surface transition-colors">
                    <td className="p-5 font-label-md text-on-surface flex items-center gap-3">
                      <span className="material-symbols-outlined text-outline-variant">domain</span> Home Manager
                    </td>
                    <td className="p-5 text-on-surface-variant text-sm leading-relaxed">Their own home's restricted data, protected child records, and moderation submission tools.</td>
                  </tr>
                  <tr className="hover:bg-surface transition-colors">
                    <td className="p-5 font-label-md text-on-surface flex items-center gap-3">
                      <span className="material-symbols-outlined text-outline-variant">admin_panel_settings</span> Platform Admin
                    </td>
                    <td className="p-5 text-on-surface-variant text-sm leading-relaxed">Everything (strictly logged and auditable for moderation and verification purposes).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
