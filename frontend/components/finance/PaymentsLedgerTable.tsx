"use client";

import { useState, useEffect, useMemo } from "react";
import { IconBuildingCommunity, IconUser } from "@tabler/icons-react";
import type { Payment } from "@/types";
import { MOCK_PAYMENTS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  EnterpriseDataTable,
  type BulkActionDef,
  type EnterpriseColumnDef,
} from "@/components/table/EnterpriseDataTable";

interface PaymentsLedgerTableProps {
  initialPayments?: Payment[];
  onDisbursementComplete?: () => void;
}

export function PaymentsLedgerTable({
  initialPayments = MOCK_PAYMENTS,
  onDisbursementComplete,
}: PaymentsLedgerTableProps) {
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [flashingId, setFlashingId] = useState<string | null>(null);
  const [simulatedError, setSimulatedError] = useState<string | null>(null);

  useEffect(() => {
    const handleDisbursed = (event: Event) => {
      const customEvent = event as CustomEvent<{ payments?: Payment[] }>;
      if (customEvent.detail?.payments) {
        setPayments([...customEvent.detail.payments]);
        if (customEvent.detail.payments[0]) {
          setFlashingId(customEvent.detail.payments[0].id);
          setTimeout(() => setFlashingId(null), 1000);
        }
      } else {
        const now = new Date().toISOString();
        setPayments((prev) =>
          prev.map((p) =>
            p.status === "PENDING"
              ? { ...p, status: "SIMULATED_SUCCESS", completed_at: now }
              : p
          )
        );
      }
    };

    window.addEventListener("carbontensor:payout-disbursed", handleDisbursed);
    return () => {
      window.removeEventListener("carbontensor:payout-disbursed", handleDisbursed);
    };
  }, []);

  const columns = useMemo<EnterpriseColumnDef<Payment>[]>(
    () => [
      {
        id: "provider_reference",
        accessorKey: "provider_reference",
        header: "Sandbox Ref",
        cell: ({ row }) => (
          <span className="font-mono font-medium text-foreground">
            {row.original.provider_reference}
          </span>
        ),
        enableHiding: false,
      },
      {
        id: "beneficiary_name",
        accessorKey: "beneficiary_name",
        header: "Beneficiary",
        cell: ({ row }) => {
          const isFarmer = row.original.beneficiary_type === "farmer";
          return (
            <div className="flex items-center gap-2 min-w-[160px]">
              <div className="size-7 rounded-control bg-muted text-muted-foreground flex items-center justify-center shrink-0">
                {isFarmer ? (
                  <IconUser size={14} stroke={1.5} />
                ) : (
                  <IconBuildingCommunity size={14} stroke={1.5} />
                )}
              </div>
              <div>
                <div className="font-medium text-foreground">
                  {row.original.beneficiary_name}
                </div>
                <div className="text-[11px] font-mono text-subtle capitalize">
                  {row.original.beneficiary_type === "farmer"
                    ? "Smallholder (70%)"
                    : "Cooperative (15%)"}
                </div>
              </div>
            </div>
          );
        },
      },
      {
        id: "beneficiary_type",
        accessorKey: "beneficiary_type",
        header: "Tier",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-muted-foreground capitalize">
            {row.original.beneficiary_type}
          </span>
        ),
      },
      {
        id: "account_number",
        accessorKey: "account_number",
        header: "Bank Account",
        cell: ({ row }) => (
          <div className="font-mono">
            <div className="text-foreground">{row.original.bank_name}</div>
            <div className="text-[11px] text-subtle tabular-nums">
              {row.original.account_number.slice(0, 4)}••••
              {row.original.account_number.slice(-2)}
            </div>
          </div>
        ),
      },
      {
        id: "amount",
        accessorKey: "amount",
        header: "Amount (NGN)",
        cell: ({ row }) => (
          <span className="font-mono tabular-nums font-medium text-foreground">
            ₦{row.original.amount.toLocaleString()}
          </span>
        ),
      },
      {
        id: "payment_provider",
        accessorKey: "payment_provider",
        header: "Rail",
        cell: () => (
          <span className="text-[11px] font-mono text-muted-foreground">
            Access Bank Sandbox (Simulated)
          </span>
        ),
      },
      {
        id: "status",
        accessorKey: "status",
        header: "Settlement",
        cell: ({ row }) => <Badge status={row.original.status} withDot />,
      },
    ],
    []
  );

  const bulkActions = useMemo<BulkActionDef<Payment>[]>(
    () => [
      {
        id: "disburse-selected",
        label: "Disburse Selected",
        variant: "accent",
        confirmTitle: "Confirm Access Bank Sandbox Batch",
        confirmDescription: (rows) => {
          const totalNgn = rows.reduce((sum, r) => sum + r.amount, 0);
          return `Execute simulated Access Bank Sandbox settlement totaling ₦${totalNgn.toLocaleString()} across ${rows.length} beneficiary account(s)?`;
        },
        confirmButtonLabel: "Execute Sandbox Batch",
        onConfirm: (rows) => {
          const ids = new Set(rows.map((r) => r.id));
          const now = new Date().toISOString();
          setPayments((prev) =>
            prev.map((p) =>
              ids.has(p.id)
                ? { ...p, status: "SIMULATED_SUCCESS", completed_at: now }
                : p
            )
          );
          if (rows[0]) {
            setFlashingId(rows[0].id);
            setTimeout(() => setFlashingId(null), 900);
          }
          onDisbursementComplete?.();
        },
      },
    ],
    [onDisbursementComplete]
  );

  return (
    <EnterpriseDataTable
      title="Access Bank Sandbox Settlement Ledger"
      subtitle="Multi-party 70/15/15 disbursement ledger mapped to Access Bank Sandbox (Simulated) test accounts."
      data={payments}
      columns={columns}
      getRowId={(r) => r.id}
      error={simulatedError}
      onRetry={() => setSimulatedError(null)}
      emptyTitle="No settlement records found"
      emptyDescription="No dividend transactions match your active beneficiary filter."
      emptyActionLabel="Reset Filters"
      searchPlaceholder="Search beneficiary, bank, or ref..."
      facetedFilter={{
        columnId: "beneficiary_type",
        label: "Beneficiary type",
        options: [
          { value: "farmer", label: "Farmers (70%)" },
          { value: "cooperative", label: "Cooperative (15%)" },
        ],
      }}
      enableSelection
      bulkActions={bulkActions}
      flashingRowId={flashingId}
      initialPinnedLeft={["provider_reference"]}
      initialPageSize={10}
      liveIndicator="SANDBOX"
      liveLabel="Access Bank Sandbox (Simulated)"
      headerActions={
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            setSimulatedError(
              "Simulated Access Bank Sandbox ledger fetch error — click Retry to reconnect."
            )
          }
        >
          Simulate Error
        </Button>
      }
    />
  );
}
