// src/pages/Home.tsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';
// import { AppBarCharts } from '@/components/AppBarCharts';
// import { NavUser } from '@/components/nav-user';

export const Home: React.FC = () => {
<<<<<<< HEAD
  const {logout } = useAuth();

  return (
    <SidebarProvider>
      <SidebarInset>
=======
  const { user, logout, roles } = useAuth();

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">Welcome, {user?.name ?? 'User'}!</h1>
      <h1 className="text-4xl font-bold mb-6">Welcome, {roles?.join(', ') ?? 'Any'}!</h1>
      <p className="mb-6 text-lg text-gray-700">
        This is your dashboard home page. You can customize it as you want.
      </p>
>>>>>>> ec08592b689b3bd5df46302db539207e98654430

      <AppSidebar/>
      {/* <AppBarCharts/> */}
      <Button onClick={logout} className="absolute top-4 right-4">
        Logout
      </Button>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Home;