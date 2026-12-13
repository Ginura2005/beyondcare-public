import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (!profile) {
    // Edge case if profile isn't created yet
    return (
      <main className="px-margin-mobile md:px-margin-desktop py-8 md:py-12 pb-24 md:pb-12">
        <h1 className="font-display-lg text-primary tracking-tight mb-2 neon-glow-text">Profile Not Found</h1>
        <p className="font-body-lg text-on-surface-variant">We couldn&apos;t find your profile details. Please contact support.</p>
      </main>
    )
  }

  return (
    <main className="px-margin-mobile md:px-margin-desktop py-8 md:py-12 pb-24 md:pb-12">
      <header className="mb-12">
        <h1 className="font-display-lg text-primary tracking-tight mb-2 neon-glow-text">Your Profile</h1>
        <p className="font-body-lg text-on-surface-variant">Manage your account settings and preferences.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <section className="lg:col-span-2 space-y-8">
          <div className="bg-surface-container-low p-6 md:p-8 hand-drawn-border shadow-lg relative">
            <div className="washi-tape"></div>
            <h2 className="font-headline-md text-primary mb-6">Account Details</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block font-label-md text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Full Name</label>
                <div className="font-body-lg text-on-surface break-words">{profile.display_name}</div>
              </div>
              
              <div>
                <label className="block font-label-md text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Email Address</label>
                <div className="font-body-lg text-on-surface break-words">{user.email}</div>
              </div>

              <div>
                <label className="block font-label-md text-on-surface-variant mb-1 uppercase tracking-wider text-[10px]">Verification Status</label>
                <div className="inline-flex items-center gap-2 bg-secondary-container/20 border border-secondary text-secondary px-4 py-2 rounded-full font-label-sm shadow-[0_0_15px_rgba(199,125,255,0.2)]">
                  <span className="material-symbols-outlined text-sm neon-glow-text">verified_user</span>
                  {profile.verification_tier === 'deeper_engagement' ? 'Fully Verified' : 'Standard Tier'}
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-dashed border-outline-variant">
              <button className="w-full sm:w-auto bg-surface text-on-surface border-2 border-outline-variant px-6 py-3 hand-drawn-border font-label-md hover:border-primary hover:text-primary transition-all">
                Edit Profile
              </button>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-6 md:p-8 hand-drawn-border relative shadow-lg">
            <h2 className="font-headline-md text-primary mb-6">Preferences</h2>
            <p className="font-body-md text-on-surface-variant mb-6">Manage how you receive updates from the homes you support.</p>
            
            <div className="space-y-4">
              <label className="flex items-start gap-4 p-4 border border-outline-variant rounded-lg bg-surface-container-highest cursor-pointer hover:border-primary transition-colors">
                <input type="checkbox" className="mt-1 w-5 h-5 bg-surface-container-high border-outline-variant text-primary focus:ring-primary rounded" defaultChecked />
                <div>
                  <div className="font-label-md text-on-surface">Email Notifications</div>
                  <div className="font-body-sm text-on-surface-variant">Receive monthly updates and receipts via email.</div>
                </div>
              </label>
              
              <label className="flex items-start gap-4 p-4 border border-outline-variant rounded-lg bg-surface-container-highest cursor-pointer hover:border-primary transition-colors">
                <input type="checkbox" className="mt-1 w-5 h-5 bg-surface-container-high border-outline-variant text-primary focus:ring-primary rounded" defaultChecked />
                <div>
                  <div className="font-label-md text-on-surface">Urgent Requests</div>
                  <div className="font-body-sm text-on-surface-variant">Notify me when a home I support has an urgent need.</div>
                </div>
              </label>
            </div>
          </div>
        </section>
        
        <section className="lg:col-span-1 space-y-6">
          <div className="sticky-note p-6 relative">
            <div className="washi-tape"></div>
            <h3 className="font-headline-sm text-secondary mb-2 neon-glow-text">Update Payment Method?</h3>
            <p className="font-body-sm text-on-surface-variant opacity-90 mb-6">
              Payment details are securely managed by our payment processor.
            </p>
            <Link href="#" className="font-label-md text-secondary hover:text-primary transition-all flex items-center gap-1 bg-surface-container px-4 py-2 rounded-lg border border-outline-variant hover:border-primary">
              Manage Payments <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
