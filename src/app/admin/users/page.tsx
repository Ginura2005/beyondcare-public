import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import RoleSelector from './RoleSelector';
import { Users } from 'lucide-react';

export default async function AdminUsersPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // Fetch all profiles ordered by newest first
  const { data: users } = await supabase
    .from('profiles')
    .select('*');

  return (
    <>
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black font-heading text-gray-900">Manage Users</h1>
          <p className="text-gray-400 text-sm mt-1">View and manage platform user roles.</p>
        </div>
        <div className="bg-slate-50 text-slate-600 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2">
          <Users className="w-4 h-4" />
          {users?.length || 0} Total
        </div>
      </header>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50 border-b text-gray-400 text-xs uppercase tracking-wide">
                <th className="p-4 font-semibold">Display Name</th>
                <th className="p-4 font-semibold">User ID</th>
                <th className="p-4 font-semibold">Verification Tier</th>
                <th className="p-4 font-semibold">Platform Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users?.map((user: any) => {
                return (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-gray-900">{user.display_name}</div>
                    </td>
                    <td className="p-4 text-gray-400 text-xs font-mono">
                      {user.id}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                        user.verification_tier === 'verified' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {user.verification_tier || 'browsing'}
                      </span>
                    </td>
                    <td className="p-4">
                      <RoleSelector userId={user.id} currentRole={user.role} />
                    </td>
                  </tr>
                );
              })}
              
              {(!users || users.length === 0) && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-400">
                    No users found.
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
