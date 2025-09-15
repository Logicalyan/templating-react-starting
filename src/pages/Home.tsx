// src/pages/Home.tsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
// import { AppBarCharts } from '@/components/AppBarCharts';
// import { NavUser } from '@/components/nav-user';

export const Home: React.FC = () => {
  const {logout } = useAuth();

  return (
    <SidebarProvider>
      <SidebarInset>

      <AppSidebar/>
      {/* <AppBarCharts/> */}
      <Button onClick={logout} className="absolute top-4 right-4">
        Logout
      </Button>
      </SidebarInset>
    </SidebarProvider>
  );
};
