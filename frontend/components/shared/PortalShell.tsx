"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconLeaf,
  IconMenu2,
  IconX,
  IconLayoutDashboard,
  IconShieldCheck,
  IconCoins,
} from "@tabler/icons-react";
import { AppSidebar } from "./AppSidebar";
import { DemoController } from "./DemoController";
import { cn } from "@/lib/utils";

interface PortalShellProps {
  children: React.ReactNode;
  roleBadge?: string;
  cooperativeName?: string;
  hideDemoController?: boolean;
}

export function PortalShell({
  children,
  roleBadge,
  cooperativeName = "Kebbi Green Rice Growers Union",
  hideDemoController = false,
}: PortalShellProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const mobileTabs = [
    { label: "Dashboard", href: "/dashboard", icon: IconLayoutDashboard },
    { label: "Verifier", href: "/verifier", icon: IconShieldCheck },
    { label: "Finance", href: "/finance", icon: IconCoins },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Mobile Top Bar (< md) */}
      <header className="md:hidden sticky top-0 z-30 h-14 bg-card border-b border-border flex items-center justify-between px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="size-8 rounded-control bg-brand flex items-center justify-center text-brand-foreground">
            <IconLeaf size={16} stroke={1.5} />
          </div>
          <span className="font-medium text-sm tracking-tight text-foreground">
            CarbonTensor
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="size-11 rounded-control text-muted-foreground hover:text-foreground hover:bg-muted flex items-center justify-center transition-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          aria-label={isMobileOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
        >
          {isMobileOpen ? <IconX size={20} stroke={1.5} /> : <IconMenu2 size={20} stroke={1.5} />}
        </button>
      </header>

      {/* Mobile Drawer Backdrop */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-foreground/50 backdrop-blur-[1px] animate-dialog-backdrop"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Slide-Out Drawer */}
      <div
        className={cn(
          "md:hidden fixed top-0 bottom-0 left-0 z-50 w-64 transition-transform duration-base ease-brand",
          isMobileOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
        )}
      >
        <AppSidebar
          isCollapsed={false}
          onToggleCollapse={() => setIsMobileOpen(false)}
          roleBadge={roleBadge}
          cooperativeName={cooperativeName}
          onNavigate={() => setIsMobileOpen(false)}
        />
      </div>

      {/* Desktop Collapsible Sidebar */}
      <div className="hidden md:block">
        <AppSidebar
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
          roleBadge={roleBadge}
          cooperativeName={cooperativeName}
        />
      </div>

      {/* Main Content Area */}
      <div
        className={cn(
          "flex-1 flex flex-col transition-all duration-base ease-brand",
          isCollapsed ? "md:pl-[72px]" : "md:pl-64"
        )}
      >
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-32 md:pb-24">
          <div key={pathname} className="animate-view-enter">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (>= 44px touch targets) */}
      <nav
        aria-label="Mobile Workspace Tabs"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-card border-t border-border grid grid-cols-3 h-14"
      >
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[11px] font-medium transition-brand",
                active ? "text-brand bg-brand-muted/50" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon size={17} stroke={1.5} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>

      {!hideDemoController && <DemoController />}
    </div>
  );
}
