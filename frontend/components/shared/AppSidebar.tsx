"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  IconLeaf,
  IconLayoutDashboard,
  IconShieldCheck,
  IconCoins,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconBuildingCommunity,
  IconUser,
  IconArrowsExchange,
  IconCheck,
  IconChevronUp,
  IconPalette,
  IconHelpCircle,
  IconSettings,
  IconExternalLink,
} from "@tabler/icons-react";
import { DEMO_PERSONAS, getStoredSession, setStoredSession } from "@/lib/mock-data";
import type { PersonaRole, MockUserSession } from "@/types";
import { cn } from "@/lib/utils";

interface AppSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  roleBadge?: string;
  cooperativeName?: string;
  onNavigate?: () => void;
}

interface NavGroup {
  label: string;
  items: Array<{
    label: string;
    href: string;
    icon: typeof IconLayoutDashboard;
    active: boolean;
  }>;
}

export function AppSidebar({
  isCollapsed,
  onToggleCollapse,
  roleBadge,
  cooperativeName = "Kebbi Green Rice Growers Union",
  onNavigate,
}: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [session, setSession] = useState<MockUserSession>(getStoredSession);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [selectedCluster, setSelectedCluster] = useState("Argungu Basin D1");
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleSessionChange = (e: Event) => {
      const customEvent = e as CustomEvent<MockUserSession>;
      if (customEvent.detail) {
        setSession(customEvent.detail);
      } else {
        setSession(getStoredSession());
      }
    };

    window.addEventListener("carbontensor:session-change", handleSessionChange);
    window.addEventListener("storage", handleSessionChange);

    return () => {
      window.removeEventListener("carbontensor:session-change", handleSessionChange);
      window.removeEventListener("storage", handleSessionChange);
    };
  }, []);

  useEffect(() => {
    if (!isSwitcherOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setIsSwitcherOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSwitcherOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isSwitcherOpen]);

  const displayName =
    session.role === "staff"
      ? "Bureau Veritas / VVB Lead"
      : session.role === "farmer"
      ? "Usman Bello (Argungu)"
      : cooperativeName;

  const displayBadge =
    roleBadge ||
    (session.role === "staff"
      ? "Field Verifier"
      : session.role === "farmer"
      ? "Smallholder Farmer"
      : "Cooperative Admin");

  const PersonaIcon =
    session.role === "staff"
      ? IconShieldCheck
      : session.role === "farmer"
      ? IconUser
      : IconBuildingCommunity;

  const handleSwitchPersona = (roleKey: PersonaRole) => {
    const updated = setStoredSession(roleKey);
    setSession(updated);
    setIsSwitcherOpen(false);
    onNavigate?.();
    router.push(DEMO_PERSONAS[roleKey].destination);
  };

  const navGroups: NavGroup[] = [
    {
      label: "Workspaces",
      items: [
        {
          label: "Cooperative Hub",
          href: "/dashboard",
          icon: IconLayoutDashboard,
          active: pathname === "/dashboard" || pathname.startsWith("/dashboard/"),
        },
      ],
    },
    {
      label: "MRV Audit",
      items: [
        {
          label: "MRV Verifier",
          href: "/verifier",
          icon: IconShieldCheck,
          active: pathname === "/verifier" || pathname.startsWith("/verifier/"),
        },
        {
          label: "Finance & Payouts",
          href: "/finance",
          icon: IconCoins,
          active: pathname === "/finance" || pathname.startsWith("/finance/"),
        },
      ],
    },
    {
      label: "System",
      items: [
        {
          label: "Design System",
          href: "/design-system",
          icon: IconPalette,
          active: pathname === "/design-system",
        },
      ],
    },
  ];

  return (
    <aside
      aria-label="Portal Sidebar Navigation"
      className={cn(
        "fixed top-0 bottom-0 left-0 z-40 bg-card text-foreground border-r border-border flex flex-col justify-between transition-all duration-base ease-brand select-none",
        isCollapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Top Workspace Header & Navigation */}
      <div className="flex flex-col gap-3 overflow-y-auto">
        <div
          className={cn(
            "h-16 flex items-center border-b border-border px-3.5 shrink-0",
            isCollapsed ? "justify-center" : "justify-between"
          )}
        >
          <Link
            href="/dashboard"
            onClick={onNavigate}
            className="flex items-center gap-2.5 min-w-0 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            title="CarbonTensor MRV Platform"
          >
            <div className="size-8 rounded-control bg-brand flex items-center justify-center text-brand-foreground shrink-0">
              <IconLeaf size={17} stroke={1.5} />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-medium text-sm tracking-tight text-foreground truncate">
                  CarbonTensor
                </span>
                <span className="text-[10px] font-mono text-subtle uppercase tracking-wider truncate">
                  Kebbi MRV Layer
                </span>
              </div>
            )}
          </Link>

          {!isCollapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="p-1.5 rounded-control text-muted-foreground hover:text-foreground hover:bg-muted transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <IconLayoutSidebarLeftCollapse size={16} stroke={1.5} />
            </button>
          )}
        </div>

        {isCollapsed && (
          <div className="flex justify-center pb-2 border-b border-border">
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Expand sidebar"
              aria-label="Expand sidebar"
              className="p-2 rounded-control text-muted-foreground hover:text-foreground hover:bg-muted transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <IconLayoutSidebarLeftExpand size={16} stroke={1.5} />
            </button>
          </div>
        )}

        {/* Cooperative Workspace Switcher */}
        {!isCollapsed && (
          <div className="px-3">
            <label htmlFor="workspace-cluster-select" className="sr-only">
              Active Cluster Workspace
            </label>
            <select
              id="workspace-cluster-select"
              value={selectedCluster}
              onChange={(e) => setSelectedCluster(e.target.value)}
              className="w-full h-9 px-2.5 rounded-control border border-border bg-background text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <option value="Argungu Basin D1">Kebbi Union • Argungu D1</option>
              <option value="Rima Valley Pilot">Kebbi Union • Rima Pilot</option>
            </select>
          </div>
        )}

        {/* Grouped Navigation Items */}
        <nav className="px-3 flex flex-col gap-4" aria-label="Main Navigation">
          {navGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-1">
              {!isCollapsed && (
                <div className="px-2.5 text-[10px] font-mono font-medium uppercase tracking-wider text-subtle">
                  {group.label}
                </div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    title={isCollapsed ? item.label : undefined}
                    aria-current={item.active ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-2.5 min-h-[40px] px-3 py-2 rounded-control text-xs font-medium transition-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                      item.active
                        ? "bg-brand-muted text-brand"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      isCollapsed && "justify-center px-0"
                    )}
                  >
                    {item.active && (
                      <span
                        data-testid="active-edge-indicator"
                        className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-pill bg-brand"
                      />
                    )}
                    <Icon size={17} stroke={1.5} className="shrink-0" />
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Pinned Bottom Utility, Persona Switcher & Profile Controls */}
      <div className="p-3 border-t border-border bg-background/60 flex flex-col gap-2">
        {!isCollapsed && (
          <div className="flex items-center justify-between px-1 text-[11px] text-muted-foreground">
            <Link
              href="/design-system"
              onClick={onNavigate}
              className="inline-flex items-center gap-1.5 py-1 hover:text-foreground transition-brand"
            >
              <IconSettings size={14} stroke={1.5} />
              <span>Tokens</span>
            </Link>
            <Link
              href="/#faq"
              onClick={onNavigate}
              className="inline-flex items-center gap-1.5 py-1 hover:text-foreground transition-brand"
            >
              <IconHelpCircle size={14} stroke={1.5} />
              <span>MRV Help</span>
            </Link>
            <Link
              href="/"
              onClick={onNavigate}
              className="inline-flex items-center gap-1 py-1 hover:text-foreground transition-brand"
              title="Public Overview"
            >
              <span>Site</span>
              <IconExternalLink size={12} stroke={1.5} />
            </Link>
          </div>
        )}

        {/* Active Profile Chip */}
        <div
          className={cn(
            "rounded-control border border-border bg-card p-2 flex items-center gap-2.5",
            isCollapsed && "justify-center p-1.5"
          )}
          title={`${displayName} • ${displayBadge}`}
        >
          <div className="size-8 rounded-control bg-brand-muted text-brand flex items-center justify-center shrink-0">
            <PersonaIcon size={16} stroke={1.5} />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium text-foreground truncate">
                {displayName}
              </div>
              <div className="text-[10px] font-mono text-subtle truncate">
                {displayBadge}
              </div>
            </div>
          )}
        </div>

        {/* Persona Switcher */}
        <div ref={switcherRef} className="relative">
          {isSwitcherOpen && (
            <div
              className={cn(
                "absolute bottom-full mb-2 bg-card border border-border rounded-card p-1.5 shadow-lg z-50 text-xs",
                isCollapsed ? "left-0 w-60" : "left-0 right-0"
              )}
            >
              <div className="px-2 py-1 text-[10px] font-mono font-medium uppercase tracking-wider text-subtle border-b border-border mb-1 flex items-center justify-between">
                <span>Switch Persona</span>
                <span>Demo</span>
              </div>
              <div className="flex flex-col gap-1">
                {(Object.keys(DEMO_PERSONAS) as PersonaRole[]).map((roleKey) => {
                  const p = DEMO_PERSONAS[roleKey];
                  const isCurrent = session.role === roleKey;
                  return (
                    <button
                      key={roleKey}
                      type="button"
                      onClick={() => handleSwitchPersona(roleKey)}
                      className={cn(
                        "w-full text-left px-2 py-1.5 rounded-control flex items-center justify-between transition-brand cursor-pointer",
                        isCurrent
                          ? "bg-brand-muted text-brand font-medium"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="text-xs font-medium leading-tight">{p.badge}</div>
                        <div className="text-[10px] text-muted-foreground truncate">
                          {p.organization}
                        </div>
                      </div>
                      {isCurrent && <IconCheck size={14} stroke={1.5} className="text-brand shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsSwitcherOpen((prev) => !prev)}
            aria-label="Switch Persona"
            aria-expanded={isSwitcherOpen}
            className={cn(
              "w-full h-9 flex items-center justify-between gap-2 px-2.5 rounded-control border border-border bg-card hover:bg-muted text-xs font-medium text-foreground transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              isCollapsed && "justify-center px-0"
            )}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <IconArrowsExchange size={14} stroke={1.5} className="text-brand shrink-0" />
              {!isCollapsed && <span>Switch Persona</span>}
            </span>
            {!isCollapsed && (
              <IconChevronUp
                size={13}
                stroke={1.5}
                className={cn(
                  "text-subtle transition-transform duration-fast",
                  isSwitcherOpen && "rotate-180"
                )}
              />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
