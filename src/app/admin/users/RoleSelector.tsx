'use client';

import { useTransition } from 'react';
import { updateUserRole } from './actions';
import { useRouter } from 'next/navigation';

export default function RoleSelector({ userId, currentRole }: { userId: string, currentRole: string }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newRole = e.target.value;
    startTransition(async () => {
      await updateUserRole(userId, newRole);
      router.refresh();
    });
  };

  return (
    <select
      value={currentRole}
      onChange={handleRoleChange}
      disabled={isPending}
      className="bg-surface-container border border-outline-variant px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 outline-none focus:border-primary disabled:opacity-50"
    >
      <option value="patron">Patron</option>
      <option value="manager">Manager</option>
      <option value="admin">Admin</option>
    </select>
  );
}
