"use client";

import {
  IconSearch,
  IconLayoutColumns,
  IconSpacingVertical,
  IconPin,
  IconX,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import type { RowData } from "@tanstack/react-table";
import { cn } from "@/lib/utils";
import type {
  BulkActionDef,
  FacetedFilterConfig,
  LiveIndicatorStatus,
  TableDensity,
} from "./types";

interface ColumnToggleItem {
  id: string;
  label: string;
  isVisible: boolean;
  canHide: boolean;
  isPinnedLeft: boolean;
  onToggleVisibility: () => void;
  onTogglePinLeft: () => void;
}

interface TableToolbarProps<TData extends RowData> {
  title: string;
  subtitle?: string;
  totalCount: number;
  filteredCount: number;
  searchValue: string;
  onSearchChange: (val: string) => void;
  searchPlaceholder?: string;
  facetedFilter?: FacetedFilterConfig;
  activeFacetValue: string;
  onFacetChange: (val: string) => void;
  density: TableDensity;
  onToggleDensity: () => void;
  columnsMeta: ColumnToggleItem[];
  selectedRows: TData[];
  onClearSelection: () => void;
  bulkActions?: BulkActionDef<TData>[];
  onTriggerBulkAction: (action: BulkActionDef<TData>) => void;
  liveIndicator?: LiveIndicatorStatus;
  liveLabel?: string;
  headerActions?: React.ReactNode;
}

export function TableToolbar<TData extends RowData>({
  title,
  subtitle,
  totalCount,
  filteredCount,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search records...",
  facetedFilter,
  activeFacetValue,
  onFacetChange,
  density,
  onToggleDensity,
  columnsMeta,
  selectedRows,
  onClearSelection,
  bulkActions = [],
  onTriggerBulkAction,
  liveIndicator,
  liveLabel,
  headerActions,
}: TableToolbarProps<TData>) {
  const hasSelection = selectedRows.length > 0;

  return (
    <div className="p-4 sm:p-5 border-b border-border flex flex-col gap-3.5 bg-card">
      {/* Row 1: Title + Live status + Primary header actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-medium text-foreground tracking-tight truncate">
              {title}
            </h2>
            <span className="px-2 py-0.5 rounded-pill text-[11px] font-mono font-medium bg-muted text-muted-foreground border border-border tabular-nums">
              {filteredCount} / {totalCount}
            </span>
            {liveIndicator && (
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-pill text-[10px] font-mono font-medium border",
                  liveIndicator === "LIVE"
                    ? "bg-status-success-bg text-status-success-fg border-status-success-fg/25"
                    : liveIndicator === "STALE"
                    ? "bg-status-warning-bg text-status-warning-fg border-status-warning-fg/25"
                    : "bg-status-info-bg text-status-info-fg border-status-info-fg/20"
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-pill",
                    liveIndicator === "LIVE"
                      ? "bg-status-success-fg animate-pulse"
                      : liveIndicator === "STALE"
                      ? "bg-status-warning-fg"
                      : "bg-status-info-fg"
                  )}
                />
                <span>{liveLabel ?? liveIndicator}</span>
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs font-normal text-muted-foreground">{subtitle}</p>
          )}
        </div>

        {headerActions && <div className="flex items-center gap-2 shrink-0">{headerActions}</div>}
      </div>

      {/* Row 2: Search + Faceted filters + Density + Column visibility/pinning */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative w-full sm:w-64">
            <IconSearch
              size={14}
              stroke={1.5}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-subtle pointer-events-none"
            />
            <input
              type="search"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="h-9 w-full pl-8 pr-3 rounded-control border border-border bg-background text-xs text-foreground placeholder:text-subtle transition-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            />
          </div>

          {facetedFilter && (
            <div
              role="group"
              aria-label={facetedFilter.label}
              className="flex flex-wrap items-center gap-1 p-1 rounded-control bg-muted border border-border"
            >
              <button
                type="button"
                onClick={() => onFacetChange("ALL")}
                className={cn(
                  "h-7 px-2.5 rounded-control text-xs font-medium transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  activeFacetValue === "ALL"
                    ? "bg-card text-foreground border border-border"
                    : "text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                All
              </button>
              {facetedFilter.options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onFacetChange(opt.value)}
                  className={cn(
                    "h-7 px-2.5 rounded-control text-xs font-medium transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                    activeFacetValue === opt.value
                      ? "bg-card text-foreground border border-border"
                      : "text-muted-foreground hover:text-foreground border border-transparent"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleDensity}
            aria-label={`Density: ${density}`}
            title="Toggle table row density"
          >
            <IconSpacingVertical size={14} stroke={1.5} />
            <span className="capitalize">{density}</span>
          </Button>

          <DropdownMenu
            align="right"
            trigger={
              <Button variant="outline" size="sm" aria-label="Columns and pinning">
                <IconLayoutColumns size={14} stroke={1.5} />
                <span>Columns</span>
              </Button>
            }
          >
            <div className="px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-subtle border-b border-border mb-1">
              Visibility &amp; Left Pin
            </div>
            <div className="flex flex-col gap-0.5 max-h-64 overflow-y-auto">
              {columnsMeta.map((col) => (
                <div
                  key={col.id}
                  className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-control hover:bg-muted text-xs"
                >
                  <label className="flex items-center gap-2 cursor-pointer flex-1 min-w-0">
                    <input
                      type="checkbox"
                      checked={col.isVisible}
                      disabled={!col.canHide}
                      onChange={col.onToggleVisibility}
                      className="rounded-control border-border accent-[var(--brand)]"
                    />
                    <span className="truncate text-foreground">{col.label}</span>
                  </label>
                  <button
                    type="button"
                    onClick={col.onTogglePinLeft}
                    aria-label={`Pin ${col.label} left`}
                    title={col.isPinnedLeft ? "Unpin column" : "Pin column left"}
                    className={cn(
                      "p-1 rounded-control transition-brand cursor-pointer",
                      col.isPinnedLeft
                        ? "bg-brand-muted text-brand"
                        : "text-subtle hover:text-foreground"
                    )}
                  >
                    <IconPin size={13} stroke={1.5} />
                  </button>
                </div>
              ))}
            </div>
          </DropdownMenu>
        </div>
      </div>

      {/* Contextual Bulk Actions Bar */}
      {hasSelection && bulkActions.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 rounded-control bg-brand-muted border border-brand/25">
          <div className="flex items-center gap-2 text-xs font-mono font-medium text-brand">
            <span className="tabular-nums">{selectedRows.length} selected</span>
            <button
              type="button"
              onClick={onClearSelection}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-control text-[11px] text-muted-foreground hover:text-foreground hover:bg-card transition-brand cursor-pointer"
            >
              <IconX size={12} stroke={1.5} />
              <span>Clear</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {bulkActions.map((action) => (
              <Button
                key={action.id}
                size="sm"
                variant={action.variant ?? "primary"}
                onClick={() => onTriggerBulkAction(action)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

