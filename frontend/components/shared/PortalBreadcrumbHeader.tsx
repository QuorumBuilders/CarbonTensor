import Link from "next/link";
import { IconChevronRight } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

export interface PortalTabLink {
  label: string;
  href: string;
  active?: boolean;
}

interface PortalBreadcrumbHeaderProps {
  breadcrumb: string;
  title: string;
  description: string;
  meta?: string;
  tabs?: PortalTabLink[];
  actions?: React.ReactNode;
}

export function PortalBreadcrumbHeader({
  breadcrumb,
  title,
  description,
  meta,
  tabs,
  actions,
}: PortalBreadcrumbHeaderProps) {
  return (
    <div className="pb-5 border-b border-border flex flex-col gap-4">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-subtle">
            <Link href="/dashboard" className="hover:text-foreground transition-brand">
              Kebbi Union
            </Link>
            <IconChevronRight size={13} stroke={1.5} />
            <span className="text-brand font-medium">{breadcrumb}</span>
            {meta && (
              <>
                <span className="text-border">•</span>
                <span>{meta}</span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-tight">
            {title}
          </h1>
          <p className="text-sm font-normal text-muted-foreground max-w-3xl leading-relaxed">
            {description}
          </p>
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
        )}
      </div>

      {tabs && tabs.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "h-8 px-3 rounded-control text-xs font-medium inline-flex items-center transition-brand border",
                tab.active
                  ? "bg-brand-muted text-brand border-brand/25"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-muted"
              )}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
