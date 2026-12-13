import { ReactNode } from 'react';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import DashboardSidebar from '@/components/layout/DashboardSidebar';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex selection:bg-primary-container selection:text-on-primary-container">
      <DashboardSidebar />
      <div className="flex-1 w-full max-w-container-max mx-auto overflow-y-auto pb-24 md:pb-0">
        {children}
      </div>
      <MobileBottomNav />
    </div>
  );
}
