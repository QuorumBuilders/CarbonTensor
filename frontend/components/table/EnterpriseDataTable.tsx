"use client";

import { useMemo, useRef, useState } from "react";
import {
  flexRender,
  type ColumnFiltersState,
  type ColumnPinningState,
  type ColumnVisibilityState,
  type PaginationState,
  type RowData,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
} from "@tanstack/react-table/legacy";
import {
  IconAlertOctagon,
  IconArrowDown,
  IconArrowUp,
  IconArrowsSort,
  IconRefresh,
  IconSearch,
} from "@tabler/icons-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog } from "@/components/ui/dialog";
import { Field, FieldLabel, Input } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { TableToolbar } from "./TableToolbar";
import { TablePagination } from "./TablePagination";
import type {
  BulkActionDef,
  EnterpriseColumnDef,
  EnterpriseDataTableProps,
  TableDensity,
} from "./types";

export type {
  BulkActionDef,
  EnterpriseColumnDef,
  EnterpriseDataTableProps,
  FacetedFilterConfig,
  LiveIndicatorStatus,
  TableDensity,
} from "./types";

export function EnterpriseDataTable<TData extends RowData>({
  title,
  subtitle,
  data,
  columns,
  getRowId,
  isLoading = false,
  error = null,
  onRetry,
  emptyTitle = "No matching records found",
  emptyDescription = "No entries match your active search or filter criteria.",
  emptyActionLabel = "Reset Filters",
  onEmptyAction,
  searchPlaceholder,
  facetedFilter,
  enableSelection = false,
  bulkActions = [],
  activeRowId,
  flashingRowId,
  onRowActivate,
  initialPinnedLeft = [],
  initialPageSize = 10,
  liveIndicator,
  liveLabel,
  headerActions,
  className,
}: EnterpriseDataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({});
  const [columnPinning, setColumnPinning] = useState<ColumnPinningState>({
    start: initialPinnedLeft,
    end: [],
  });
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });
  const [density, setDensity] = useState<TableDensity>("comfortable");
  const [pendingAction, setPendingAction] = useState<BulkActionDef<TData> | null>(null);
  const [actionNote, setActionNote] = useState("");
  const [isConfirming, setIsConfirming] = useState(false);

  const rowRefs = useRef<Map<number, HTMLTableRowElement>>(new Map());

  const activeFacetValue = useMemo(() => {
    if (!facetedFilter) return "ALL";
    const found = columnFilters.find((f) => f.id === facetedFilter.columnId);
    return typeof found?.value === "string" ? found.value : "ALL";
  }, [columnFilters, facetedFilter]);

  const handleFacetChange = (val: string) => {
    if (!facetedFilter) return;
    setColumnFilters((prev) => {
      const rest = prev.filter((f) => f.id !== facetedFilter.columnId);
      return val === "ALL" ? rest : [...rest, { id: facetedFilter.columnId, value: val }];
    });
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  const mergedColumns = useMemo<EnterpriseColumnDef<TData>[]>(() => {
    if (!enableSelection) return columns;
    const selectCol: EnterpriseColumnDef<TData> = {
      id: "__select__",
      header: ({ table }) => (
        <input
          type="checkbox"
          checked={table.getIsAllPageRowsSelected()}
          onChange={table.getToggleAllPageRowsSelectedHandler()}
          aria-label="Select all visible rows"
          className="rounded-control border-border accent-[var(--brand)] cursor-pointer"
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
          onClick={(e) => e.stopPropagation()}
          aria-label={`Select row ${getRowId(row.original)}`}
          className="rounded-control border-border accent-[var(--brand)] cursor-pointer"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    };
    return [selectCol, ...columns];
  }, [columns, enableSelection, getRowId]);

  const table = useLegacyTable({
    data,
    columns: mergedColumns,
    getRowId,
    state: {
      sorting,
      globalFilter,
      columnFilters,
      columnVisibility,
      columnPinning,
      rowSelection,
      pagination,
    },
    enableRowSelection: enableSelection,
    enableMultiSort: true,
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnPinningChange: setColumnPinning,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const visibleRows = table.getRowModel().rows;
  const filteredTotal = table.getFilteredRowModel().rows.length;
  const selectedRowsData = table.getSelectedRowModel().rows.map((r) => r.original);

  const columnsMeta = table
    .getAllLeafColumns()
    .filter((col) => col.id !== "__select__")
    .map((col) => {
      const headerLabel =
        typeof col.columnDef.header === "string" ? col.columnDef.header : col.id;
      const isPinnedLeft = (columnPinning.start ?? []).includes(col.id);
      return {
        id: col.id,
        label: headerLabel,
        isVisible: col.getIsVisible(),
        canHide: col.getCanHide(),
        isPinnedLeft,
        onToggleVisibility: () => col.toggleVisibility(),
        onTogglePinLeft: () => {
          setColumnPinning((prev) => {
            const currentStart = prev.start ?? [];
            const nextStart = currentStart.includes(col.id)
              ? currentStart.filter((id) => id !== col.id)
              : [...currentStart, col.id];
            return { ...prev, start: nextStart };
          });
        },
      };
    });

  const handleResetFilters = () => {
    setGlobalFilter("");
    setColumnFilters([]);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
    onEmptyAction?.();
  };

  const handleRowKeyDown = (
    e: React.KeyboardEvent<HTMLTableRowElement>,
    idx: number,
    rowData: TData,
    toggleSelected: () => void
  ) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      rowRefs.current.get(Math.min(visibleRows.length - 1, idx + 1))?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      rowRefs.current.get(Math.max(0, idx - 1))?.focus();
    } else if (e.key === "Enter") {
      e.preventDefault();
      onRowActivate?.(rowData);
    } else if (e.key === " " && enableSelection) {
      e.preventDefault();
      toggleSelected();
    }
  };

  const cellPadding = density === "compact" ? "py-2 px-3" : "py-3.5 px-4";
  const headPadding = density === "compact" ? "py-2 px-3" : "py-3 px-4";
  const visibleColumnCount = table.getVisibleLeafColumns().length;

  const confirmBulkAction = async () => {
    if (!pendingAction) return;
    setIsConfirming(true);
    try {
      if (pendingAction.requiresNote) {
        await pendingAction.onConfirm(selectedRowsData, actionNote.trim() || undefined);
      } else {
        await pendingAction.onConfirm(selectedRowsData);
      }
      setRowSelection({});
      setActionNote("");
      setPendingAction(null);
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <div
      data-testid="enterprise-table-container"
      data-density={density}
      className={cn(
        "rounded-card border border-border bg-card overflow-hidden flex flex-col",
        className
      )}
    >
      <TableToolbar
        title={title}
        subtitle={subtitle}
        totalCount={data.length}
        filteredCount={filteredTotal}
        searchValue={globalFilter}
        onSearchChange={(val) => {
          setGlobalFilter(val);
          setPagination((prev) => ({ ...prev, pageIndex: 0 }));
        }}
        searchPlaceholder={searchPlaceholder}
        facetedFilter={facetedFilter}
        activeFacetValue={activeFacetValue}
        onFacetChange={handleFacetChange}
        density={density}
        onToggleDensity={() =>
          setDensity((prev) => (prev === "comfortable" ? "compact" : "comfortable"))
        }
        columnsMeta={columnsMeta}
        selectedRows={selectedRowsData}
        onClearSelection={() => setRowSelection({})}
        bulkActions={bulkActions}
        onTriggerBulkAction={(action) => {
          setActionNote("");
          setPendingAction(action);
        }}
        liveIndicator={liveIndicator}
        liveLabel={liveLabel}
        headerActions={headerActions}
      />

      {/* Error State */}
      {error && !isLoading ? (
        <div className="py-12 px-6 text-center flex flex-col items-center gap-3">
          <div className="size-10 rounded-control bg-status-error-bg text-status-error-fg flex items-center justify-center">
            <IconAlertOctagon size={20} stroke={1.5} />
          </div>
          <div className="space-y-1 max-w-md">
            <h3 className="text-sm font-medium text-foreground">
              Failed to load ledger data
            </h3>
            <p className="text-xs font-normal text-muted-foreground">{error}</p>
          </div>
          {onRetry && (
            <Button variant="danger" size="sm" onClick={onRetry}>
              <IconRefresh size={14} stroke={1.5} />
              <span>Retry</span>
            </Button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto max-h-[540px]">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const isPinned = (columnPinning.start ?? []).includes(header.column.id);
                    const sorted = header.column.getIsSorted();
                    const canSort = header.column.getCanSort();

                    return (
                      <TableHead
                        key={header.id}
                        className={cn(
                          headPadding,
                          isPinned && "sticky left-0 z-20 bg-muted border-r border-border"
                        )}
                      >
                        {header.isPlaceholder ? null : canSort ? (
                          <button
                            type="button"
                            onClick={header.column.getToggleSortingHandler()}
                            className="inline-flex items-center gap-1.5 text-left hover:text-foreground transition-brand cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-control"
                          >
                            <span>
                              {flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                            </span>
                            {sorted === "asc" ? (
                              <IconArrowUp size={13} stroke={1.5} className="text-brand" />
                            ) : sorted === "desc" ? (
                              <IconArrowDown size={13} stroke={1.5} className="text-brand" />
                            ) : (
                              <IconArrowsSort size={13} stroke={1.5} className="text-subtle" />
                            )}
                          </button>
                        ) : (
                          flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )
                        )}
                      </TableHead>
                    );
                  })}
                </tr>
              ))}
            </TableHeader>

            <TableBody>
              {isLoading ? (
                Array.from({ length: 4 }).map((_, rowIdx) => (
                  <tr
                    key={rowIdx}
                    data-testid={rowIdx === 0 ? "enterprise-table-skeleton" : undefined}
                    className="border-b border-border"
                  >
                    {Array.from({ length: Math.max(1, visibleColumnCount) }).map(
                      (__, colIdx) => (
                        <td key={colIdx} className={cellPadding}>
                          <Skeleton className="h-4 w-24" />
                        </td>
                      )
                    )}
                  </tr>
                ))
              ) : visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={Math.max(1, visibleColumnCount)} className="py-12 px-6 text-center">
                    <div className="max-w-sm mx-auto flex flex-col items-center gap-2.5">
                      <div className="size-10 rounded-control bg-muted text-muted-foreground flex items-center justify-center">
                        <IconSearch size={18} stroke={1.5} />
                      </div>
                      <h3 className="text-sm font-medium text-foreground">{emptyTitle}</h3>
                      <p className="text-xs font-normal text-muted-foreground leading-relaxed">
                        {emptyDescription}
                      </p>
                      <Button variant="outline" size="sm" onClick={handleResetFilters}>
                        {emptyActionLabel}
                      </Button>
                    </div>
                  </td>
                </tr>
              ) : (
                visibleRows.map((row, idx) => {
                  const rowKey = getRowId(row.original);
                  const isActive = activeRowId === rowKey;
                  const isFlashing = flashingRowId === rowKey;

                  return (
                    <TableRow
                      key={row.id}
                      ref={(el) => {
                        if (el) rowRefs.current.set(idx, el);
                        else rowRefs.current.delete(idx);
                      }}
                      tabIndex={0}
                      data-selected={row.getIsSelected() ? "true" : undefined}
                      onClick={() => onRowActivate?.(row.original)}
                      onKeyDown={(e) =>
                        handleRowKeyDown(
                          e,
                          idx,
                          row.original,
                          () => row.toggleSelected()
                        )
                      }
                      className={cn(
                        "cursor-pointer",
                        isActive && "bg-brand-muted/50",
                        row.getIsSelected() && !isActive && "bg-muted/40",
                        isFlashing && "animate-telemetry-flash"
                      )}
                    >
                      {row.getVisibleCells().map((cell) => {
                        const isPinned = (columnPinning.start ?? []).includes(
                          cell.column.id
                        );
                        return (
                          <TableCell
                            key={cell.id}
                            className={cn(
                              cellPadding,
                              "text-xs",
                              isPinned &&
                                "sticky left-0 z-10 bg-card border-r border-border"
                            )}
                          >
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      )}

      {!isLoading && !error && filteredTotal > 0 && (
        <TablePagination
          pageIndex={pagination.pageIndex}
          pageSize={pagination.pageSize}
          pageCount={table.getPageCount()}
          totalFiltered={filteredTotal}
          canPrevious={table.getCanPreviousPage()}
          canNext={table.getCanNextPage()}
          onPrevious={() => table.previousPage()}
          onNext={() => table.nextPage()}
          onPageSizeChange={(size) =>
            setPagination({ pageIndex: 0, pageSize: size })
          }
        />
      )}

      <AlertDialog
        open={Boolean(pendingAction)}
        onOpenChange={(open) => {
          if (!open) setPendingAction(null);
        }}
        title={pendingAction?.confirmTitle ?? "Confirm Action"}
        description={
          pendingAction ? pendingAction.confirmDescription(selectedRowsData) : ""
        }
        confirmLabel={pendingAction?.confirmButtonLabel ?? "Confirm"}
        variant={pendingAction?.variant === "danger" ? "danger" : "accent"}
        isBusy={isConfirming}
        onConfirm={confirmBulkAction}
      >
        {pendingAction?.requiresNote && (
          <Field>
            <FieldLabel htmlFor="bulk-action-note">Audit Note</FieldLabel>
            <Input
              id="bulk-action-note"
              value={actionNote}
              onChange={(e) => setActionNote(e.target.value)}
              placeholder={pendingAction.notePlaceholder ?? "Enter verification note..."}
            />
          </Field>
        )}
      </AlertDialog>
    </div>
  );
}
