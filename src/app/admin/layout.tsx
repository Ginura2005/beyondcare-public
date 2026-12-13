import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import AdminSidebar from '@/components/admin/AdminSidebar';

export const metadata = {
  title: 'Admin Console | BeyondCare',
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: { user } } = await supabase.auth.getUser();
  
  let adminName = "Platform Admin";

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('display_name')
      .eq('id', user.id)
      .single();
      
    if (profile?.display_name) {
      adminName = profile.display_name;
    }
  }

  return (
    <AdminSidebar adminName={adminName}>
      {children}
    </AdminSidebar>
  );
}
