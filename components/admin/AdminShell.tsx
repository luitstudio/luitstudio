"use client";

// Adapted from Studio Admin's dashboard layout, app-sidebar and nav-main.
import { type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LogOut, Mail, PlusCircle } from "lucide-react";
import { GeistSans } from "geist/font/sans";
import { adminNavItems, isAdminNavItemActive } from "@/components/admin/admin-nav-items";
import { SearchDialog } from "@/components/admin/studio-original/SearchDialog";
import { Button } from "@/components/admin/studio-original/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/admin/studio-original/ui/dropdown-menu";
import { Separator } from "@/components/admin/studio-original/ui/separator";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/admin/studio-original/ui/sidebar";
import { TooltipProvider } from "@/components/admin/studio-original/ui/tooltip";

export function AdminShell({ children, email, signOut }: { children: ReactNode; email: string; signOut: () => Promise<void> }) {
  const pathname = usePathname();
  return <div className={`studio-original dark ${GeistSans.className}`} data-studio-theme="dark">
    <TooltipProvider>
    <SidebarProvider style={{ "--sidebar-width": "17rem" } as React.CSSProperties}>
      <Sidebar collapsible="icon">
        <SidebarHeader><SidebarMenu><SidebarMenuItem><SidebarMenuButton asChild><Link href="/admin"><span className="grid size-4 place-items-center rounded-sm bg-foreground text-background text-xs font-bold">L</span><span className="text-base font-semibold">Luit Studio</span></Link></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarHeader>
        <SidebarContent><SidebarGroup><SidebarGroupContent className="flex flex-col gap-2"><SidebarMenu><SidebarMenuItem className="flex items-center gap-2">
          <DropdownMenu><DropdownMenuTrigger asChild><SidebarMenuButton tooltip="Quick Create" className="admin-quick-create min-h-10 min-w-8 rounded-[10px] border-0 bg-[#e5e5e5] text-[#171717] hover:bg-[#d4d4d4] hover:text-[#171717]"><PlusCircle className="size-[18px]" /><span>Quick Create</span></SidebarMenuButton></DropdownMenuTrigger><DropdownMenuContent sideOffset={8} className="quick-create-menu z-[100] min-w-[220px] rounded-xl border border-[#303030] bg-[#1c1c1c] p-1.5 text-[#e4e4e7] opacity-100 shadow-[0_16px_32px_rgb(0_0_0_/_0.45)] ring-0"><DropdownMenuItem asChild className="min-h-9 rounded-md px-2.5 py-2 text-sm text-[#e4e4e7] focus:bg-[#2a2a2a] focus:text-[#fafafa]"><Link href="/admin/blog/new">New post</Link></DropdownMenuItem><DropdownMenuItem asChild className="min-h-9 rounded-md px-2.5 py-2 text-sm text-[#e4e4e7] focus:bg-[#2a2a2a] focus:text-[#fafafa]"><Link href="/admin/careers/new">New opening</Link></DropdownMenuItem><DropdownMenuItem asChild className="min-h-9 rounded-md px-2.5 py-2 text-sm text-[#e4e4e7] focus:bg-[#2a2a2a] focus:text-[#fafafa]"><Link href="/admin/team/new">Add team member</Link></DropdownMenuItem><DropdownMenuItem asChild className="min-h-9 rounded-md px-2.5 py-2 text-sm text-[#e4e4e7] focus:bg-[#2a2a2a] focus:text-[#fafafa]"><Link href="/admin/certificates/new">Issue certificate</Link></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          <Button asChild size="icon" variant="outline" className="h-9 w-9 shrink-0 border-[#303030] bg-[#181818] text-[#a1a1aa] shadow-none hover:bg-[#262626] hover:text-[#fafafa] group-data-[collapsible=icon]:opacity-0"><Link href="/admin/contact-submissions" aria-label="Messages"><Mail /></Link></Button>
        </SidebarMenuItem></SidebarMenu></SidebarGroupContent></SidebarGroup><SidebarGroup><SidebarGroupLabel>Workspace</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>{adminNavItems.map(item => <SidebarMenuItem key={item.href}><SidebarMenuButton asChild tooltip={item.label} isActive={isAdminNavItemActive(pathname, item.href)}><Link href={item.href} aria-current={isAdminNavItemActive(pathname, item.href) ? "page" : undefined}><item.icon /><span>{item.label}</span></Link></SidebarMenuButton></SidebarMenuItem>)}</SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
        <SidebarFooter><SidebarMenu><SidebarMenuItem><DropdownMenu><DropdownMenuTrigger asChild><SidebarMenuButton size="lg"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-foreground">{email.charAt(0).toUpperCase()}</span><span className="grid flex-1 text-left text-sm"><span className="truncate font-medium">Admin account</span><span className="truncate text-xs text-muted-foreground">{email}</span></span><ChevronDown /></SidebarMenuButton></DropdownMenuTrigger><DropdownMenuContent side="top" align="end" sideOffset={8} className="z-[100] min-w-[220px] rounded-xl border border-[#303030] bg-[#1c1c1c] p-1.5 text-[#e4e4e7] opacity-100 shadow-[0_16px_32px_rgb(0_0_0_/_0.45)] ring-0"><DropdownMenuLabel className="px-2.5 py-2 text-[#a1a1aa]">{email}</DropdownMenuLabel><DropdownMenuSeparator className="bg-[#303030]" /><DropdownMenuItem asChild className="min-h-9 rounded-md px-2.5 py-2 text-sm text-[#e4e4e7] focus:bg-[#2a2a2a] focus:text-[#fafafa]"><Link href="/">View website</Link></DropdownMenuItem><DropdownMenuItem asChild className="min-h-9 rounded-md px-2.5 py-2 text-sm text-[#e4e4e7] focus:bg-[#2a2a2a] focus:text-[#fafafa]"><form action={signOut}><button type="submit" className="flex w-full items-center gap-2"><LogOut size={16} />Sign out</button></form></DropdownMenuItem></DropdownMenuContent></DropdownMenu></SidebarMenuItem></SidebarMenu></SidebarFooter>
      </Sidebar>
      <SidebarInset className="min-w-0"><header className="flex h-12 shrink-0 items-center gap-2 border-b border-border"><div className="flex w-full min-w-0 items-center px-4 lg:px-6"><SidebarTrigger className="-ml-1" /><Separator orientation="vertical" className="mx-2 h-4" /><SearchDialog /></div></header><main className="min-h-0 min-w-0 flex-1 p-4 md:p-6">{children}</main></SidebarInset>
    </SidebarProvider>
    </TooltipProvider>
  </div>;
}
