'use client';

import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  User,
  Settings,
  ShieldCheck,
  Building,
  LogOut,
} from "lucide-react";
import Logo from "@/components/common/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { AdminAuthProvider, AdminAuthGuard, useAdminAuth } from '@/context/AdminAuthProvider';

function DashboardApp({ children }: { children: React.ReactNode }) {
  const { logout } = useAdminAuth();

  return (
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <Logo className="text-xl" />
              <SidebarTrigger className="ml-auto" />
            </div>
          </SidebarHeader>
          <SidebarContent>
            <DashboardNav />
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={"https://picsum.photos/seed/admin-avatar/40/40"} alt={"Admin User"} />
                <AvatarFallback>{'A'}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm truncate">
                <span className="font-semibold text-sidebar-foreground truncate">Admin User</span>
                <span className="text-muted-foreground truncate">admin@example.com</span>
              </div>
              <Button variant="ghost" size="icon" className="ml-auto flex-shrink-0" onClick={logout}>
                  <LogOut />
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>{children}</SidebarInset>
      </SidebarProvider>
  );
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminAuthProvider>
      <AdminAuthGuard>
        <DashboardApp>
          {children}
        </DashboardApp>
      </AdminAuthGuard>
    </AdminAuthProvider>
  );
}

function DashboardNav() {
  return (
    <div className="flex flex-col justify-between h-full">
      <SidebarMenu>
        <SidebarMenuItem>
          <p className="px-2 py-1 text-xs font-semibold text-muted-foreground">Admin</p>
          <SidebarMenuButton asChild>
            <Link href="/admin">
              <ShieldCheck />
              Overview
            </Link>
          </SidebarMenuButton>
          <SidebarMenuButton asChild>
            <Link href="/admin/restaurants">
              <Building />
              Restaurants
            </Link>
          </SidebarMenuButton>
          <SidebarMenuButton asChild>
            <Link href="/admin/users">
              <User />
              Users
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      
      <SidebarMenu>
        <SidebarMenuButton asChild>
          <Link href="#">
            <Settings />
            Settings
          </Link>
        </SidebarMenuButton>
      </SidebarMenu>
    </div>
  );
}
