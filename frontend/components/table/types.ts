import type { ReactNode } from "react";
import type { RowData } from "@tanstack/react-table";
import type { LegacyColumnDef } from "@tanstack/react-table/legacy";

export type EnterpriseColumnDef<TData extends RowData> = LegacyColumnDef<TData, unknown>;

export type TableDensity = "comfortable" | "compact";

export type LiveIndicatorStatus = "LIVE" | "STALE" | "SANDBOX";

export interface FacetedFilterOption {
  value: string;
  label: string;
}

export interface FacetedFilterConfig {
  columnId: string;
  label: string;
  options: FacetedFilterOption[];
}

export interface BulkActionDef<TData extends RowData> {
  id: string;
  label: string;
  variant?: "primary" | "accent" | "danger" | "outline";
  confirmTitle: string;
  confirmDescription: (selectedRows: TData[]) => string;
  confirmButtonLabel?: string;
  requiresNote?: boolean;
  notePlaceholder?: string;
  onConfirm: (selectedRows: TData[], note?: string) => void | Promise<void>;
}

export interface EnterpriseDataTableProps<TData extends RowData> {
  title: string;
  subtitle?: string;
  data: TData[];
  columns: EnterpriseColumnDef<TData>[];
  getRowId: (row: TData) => string;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  searchPlaceholder?: string;
  facetedFilter?: FacetedFilterConfig;
  enableSelection?: boolean;
  bulkActions?: BulkActionDef<TData>[];
  activeRowId?: string | null;
  flashingRowId?: string | null;
  onRowActivate?: (row: TData) => void;
  initialPinnedLeft?: string[];
  initialPageSize?: number;
  liveIndicator?: LiveIndicatorStatus;
  liveLabel?: string;
  headerActions?: ReactNode;
  className?: string;
}

