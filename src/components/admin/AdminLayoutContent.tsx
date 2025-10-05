'use client';

import { AppLogo } from '@/components/app-logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarFooter } from '@/components/ui/sidebar';
import { LayoutDashboard, Users, BarChart, Settings, LogOut, Building, ChevronDown, Package, Search, Bell } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { LanguageSwitcher } from '../language-switcher';

const mockDepartments: { id: string; name: string }[] = [];

function AdminUserMenu({ inHeader }: { inHeader?: boolean }) {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  if (!inHeader) {
     return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="w-full justify-start items-center gap-2 px-2">
            <Avatar className="h-9 w-9 border-2 border-primary/50">
              <AvatarImage src="https://picsum.photos/seed/admin1/100/100" alt="Admin User" data-ai-hint="professional portrait" />
              <AvatarFallback>AU</AvatarFallback>
            </Avatar>
            <div className="text-left group-data-[collapsible=icon]:hidden">
              <p className="text-sm font-medium leading-none">Admin User</p>
              <p className="text-xs leading-none text-muted-foreground">
                admin@civis.ai
              </p>
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" side="right" forceMount>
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
     )
  }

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

export function AdminLayoutContent({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const locale = pathname.split('/')[1] || 'en';
    const [isDeptSubmenuOpen, setIsDeptSubmenuOpen] = useState(pathname.startsWith(`/${locale}/admin/departments`));

    const navItems = [
        { href: `/${locale}/admin/dashboard`, icon: LayoutDashboard, label: "Dashboard" },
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
              CivitasAI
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
                    <ChevronDown className={`transition-transform duration-200 group-data-[collapsible=icon]:hidden ${isDeptSubmenuOpen ? 'rotate-180' : ''}`} />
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
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
             <SidebarMenu>
                 <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="Settings" isActive={pathname.startsWith(`/${locale}/admin/settings`)}>
                        <Link href="#">
                        <Settings />
                        <span>Settings</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
             </SidebarMenu>
            <AdminUserMenu />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-6 sticky top-0 z-30">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1">
             <h1 className="text-xl font-semibold">Dashboard</h1>
          </div>
          <div className="relative flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
            />
          </div>
          <LanguageSwitcher />
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <AdminUserMenu inHeader={true} />
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
