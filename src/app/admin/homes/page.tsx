import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { approveHome, rejectHome } from './actions';
import { CheckCircle, XCircle, Building2 } from 'lucide-react';

export default async function AdminHomesPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // Fetch all homes ordered by newest first
  const { data: homes } = await supabase
    .from('homes')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <>
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black font-heading text-gray-900">Manage Homes</h1>
          <p className="text-gray-400 text-sm mt-1">Review and approve new home registrations.</p>
        </div>
        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2">
          <Building2 className="w-4 h-4" />
          {homes?.length || 0} Total
        </div>
      </header>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50 border-b text-gray-400 text-xs uppercase tracking-wide">
                <th className="p-4 font-semibold">Home Details</th>
                <th className="p-4 font-semibold">District</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {homes?.map((home: any) => {
                const isPending = !home.verified_at;
                
                return (
                  <tr key={home.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-gray-900">{home.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        <Link href={`/homes/${home.id}`} target="_blank" className="text-primary hover:underline flex items-center gap-1">
                          View public profile <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                        </Link>
                      </div>
                    </td>
                    <td className="p-4 text-gray-600">{home.district}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${!isPending ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {!isPending ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td className="p-4">
                      {isPending && (
                        <div className="flex gap-2">
                          <form action={async () => {
                            'use server';
                            await approveHome(home.id);
                          }}>
                            <button
                              type="submit"
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                              style={{ background: 'hsl(152,68%,93%)', color: 'hsl(152,45%,36%)' }}
                              title="Approve this home"
                            >
                              <CheckCircle className="w-3.5 h-3.5" /> Approve
                            </button>
                          </form>
                          
                          <form action={async () => {
                            'use server';
                            await rejectHome(home.id);
                          }}>
                            <button
                              type="submit"
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                              style={{ background: 'hsl(0,80%,95%)', color: 'hsl(0,65%,42%)' }}
                              title="Reject this home"
                            >
                              <XCircle className="w-3.5 h-3.5" /> Reject
                            </button>
                          </form>
                        </div>
                      )}
                      {!isPending && (
                        <span className="text-gray-400 text-xs">No actions required</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              
              {(!homes || homes.length === 0) && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-400">
                    No homes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
