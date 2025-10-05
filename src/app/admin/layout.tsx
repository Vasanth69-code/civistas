'use client';

import { AppLogo } from '@/components/app-logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { LayoutDashboard, Users, BarChart, Settings, LogOut, Building, ChevronDown, Package } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const mockDepartments: { id: string; name: string }[] = [];

function AdminUserMenu() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
          <Avatar className="h-9 w-9 border-2 border-primary/50">
            <AvatarImage src="https://picsum.photos/seed/admin1/100/100" alt="Admin User" data-ai-hint="professional portrait" />
            <AvatarFallback>AU</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Admin User</p>
            <p className="text-xs leading-none text-muted-foreground">
              admin@civis.ai
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Settings className="mr-2" />
            <span>Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={`/${locale}/`}>
             <LogOut className="mr-2" />
             <span>Logout</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const locale = pathname.split('/')[1] || 'en';
    const [isDeptSubmenuOpen, setIsDeptSubmenuOpen] = useState(pathname.startsWith(`/${locale}/admin/departments`));

    const navItems = [
        { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
        { href: "#", icon: Package, label: "Reports" },
        { href: "#", icon: Users, label: "Users" },
        { href: "#", icon: BarChart, label: "Analytics" },
    ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href={`/${locale}/admin/dashboard`} className="flex items-center gap-2 p-2">
            <AppLogo />
            <h2 className="text-xl font-semibold font-headline group-data-[collapsible=icon]:hidden">
              CivitasAI Admin
            </h2>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                <SidebarMenuButton asChild tooltip={item.label} isActive={pathname.startsWith(item.href)}>
                    <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
                 <SidebarMenuButton 
                    onClick={() => setIsDeptSubmenuOpen(!isDeptSubmenuOpen)} 
                    isActive={pathname.startsWith(`/${locale}/admin/departments`)}
                    className="justify-between"
                >
                    <div className="flex items-center gap-2">
                        <Building />
                        <span>Departments</span>
                    </div>
                    <ChevronDown className={`transition-transform duration-200 ${isDeptSubmenuOpen ? 'rotate-180' : ''}`} />
                </SidebarMenuButton>
                {isDeptSubmenuOpen && (
                    <SidebarMenuSub>
                        <SidebarMenuSubItem>
                             <SidebarMenuSubButton asChild isActive={pathname === `/${locale}/admin/departments`}>
                                <Link href={`/${locale}/admin/departments`}>All Departments</Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        {mockDepartments.map((dept) => (
                        <SidebarMenuSubItem key={dept.id}>
                            <SidebarMenuSubButton asChild isActive={pathname === `/${locale}/admin/departments/${dept.id}`}>
                                <Link href={`/${locale}/admin/departments/${dept.id}`}>{dept.name}</Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        ))}
                  </SidebarMenuSub>
                )}
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Settings" isActive={pathname.startsWith(`/${locale}/admin/settings`)}>
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-6 sticky top-0 z-30">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1">
             <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          </div>
          <AdminUserMenu />
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
