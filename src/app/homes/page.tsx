import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomesDirectoryClient from '@/components/homes/HomesDirectoryClient';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';

export default async function HomesDirectoryPage() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  
  const { data: homes } = await supabase.from('homes').select('*');

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col paper-grain selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      <HomesDirectoryClient initialHomes={homes || []} />
      <Footer />
    </div>
  );
}
