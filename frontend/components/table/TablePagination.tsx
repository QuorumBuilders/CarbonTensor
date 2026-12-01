"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

interface TablePaginationProps {
  pageIndex: number;
  pageSize: number;
  pageCount: number;
  totalFiltered: number;
  canPrevious: boolean;
  canNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onPageSizeChange: (size: number) => void;
}

export function TablePagination({
  pageIndex,
  pageSize,
  pageCount,
  totalFiltered,
  canPrevious,
  canNext,
  onPrevious,
  onNext,
  onPageSizeChange,
}: TablePaginationProps) {
  const start = totalFiltered === 0 ? 0 : pageIndex * pageSize + 1;
  const end = Math.min(totalFiltered, (pageIndex + 1) * pageSize);

  return (
    <div className="px-4 sm:px-5 py-3 border-t border-border bg-background flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-muted-foreground">
      <div className="flex items-center gap-3">
        <span className="tabular-nums">
          Showing {start}–{end} of {totalFiltered}
        </span>
        <label className="inline-flex items-center gap-1.5">
          <span className="text-subtle">Rows:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            aria-label="Rows per page"
            className="h-7 px-2 rounded-control border border-border bg-card text-foreground text-xs font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {[5, 10, 25, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center gap-2">
        <span className="tabular-nums text-subtle">
          Page {pageCount === 0 ? 0 : pageIndex + 1} of {pageCount}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={!canPrevious}
          onClick={onPrevious}
          aria-label="Previous page"
        >
          <IconChevronLeft size={14} stroke={1.5} />
          <span>Prev</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={!canNext}
          onClick={onNext}
          aria-label="Next page"
        >
          <span>Next</span>
          <IconChevronRight size={14} stroke={1.5} />
        </Button>
      </div>
    </div>
  );
}

