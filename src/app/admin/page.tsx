import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { Building2, Users, Receipt, Shield, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // Fetch real counts
  const { count: pendingHomesCount } = await supabase
    .from('homes')
    .select('*', { count: 'exact', head: true })
    .is('verified_at', null);

  const { count: totalUsersCount } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true });

  // For now, these are 0 since receipts/moderation aren't built
  const pendingReceiptsCount = 0;
  const pendingModerationCount = 0;

  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-black font-heading text-gray-900">Admin Console</h1>
        <p className="text-gray-400 text-sm mt-1">Platform Control Centre</p>
      </header>

      {/* Prototype warning */}
      <div className="flex items-start gap-3 p-4 rounded-xl mb-8"
        style={{ background: 'hsl(42,100%,96%)', border: '1px solid hsl(42,90%,82%)' }}>
        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-amber-800 font-bold text-sm">Prototype Mode Active</h3>
          <p className="text-amber-700 text-xs mt-0.5">Some live features (like receipts processing) are not yet fully implemented.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Pending Homes', value: pendingHomesCount || 0, icon: Building2, color: 'hsl(205,69%,50%)', bg: 'hsl(205,100%,95%)' },
          { label: 'Pending Receipts', value: pendingReceiptsCount, icon: Receipt, color: 'hsl(152,45%,42%)', bg: 'hsl(152,68%,94%)' },
          { label: 'Pending Moderation', value: pendingModerationCount, icon: Shield, color: 'hsl(240,55%,58%)', bg: 'hsl(240,67%,96%)' },
          { label: 'Total Users', value: totalUsersCount || 0, icon: Users, color: 'hsl(210,16%,42%)', bg: 'hsl(210,20%,96%)' },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-2xl border shadow-sm overflow-hidden"
            >
              <div className="h-1 w-full" style={{ background: card.color }} />
              <div className="p-5 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: card.bg }}>
                  <Icon className="w-5 h-5" style={{ color: card.color }} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium leading-tight">{card.label}</p>
                  <p className="text-3xl font-black font-heading mt-1" style={{ color: card.color }}>{card.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Links */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden p-6 flex flex-col justify-center items-center text-center">
           <Building2 className="w-12 h-12 text-blue-500 mb-4 opacity-50" />
           <h3 className="font-bold text-lg mb-2">Manage Homes</h3>
           <p className="text-gray-500 text-sm mb-4">Review, approve, or reject new orphanage registrations.</p>
           <Link href="/admin/homes" className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-100 transition-colors">
             Go to Homes
           </Link>
        </div>

        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden p-6 flex flex-col justify-center items-center text-center">
           <Users className="w-12 h-12 text-slate-500 mb-4 opacity-50" />
           <h3 className="font-bold text-lg mb-2">Manage Users</h3>
           <p className="text-gray-500 text-sm mb-4">View platform users and assign manager or admin roles.</p>
           <Link href="/admin/users" className="bg-slate-50 text-slate-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 transition-colors">
             Go to Users
           </Link>
        </div>
      </div>
    </>
  );
}
