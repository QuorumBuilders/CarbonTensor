"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PortalShell } from "@/components/shared/PortalShell";
import { PortalBreadcrumbHeader } from "@/components/shared/PortalBreadcrumbHeader";
import { SplitVisualizer } from "@/components/finance/SplitVisualizer";
import { PaymentsLedgerTable } from "@/components/finance/PaymentsLedgerTable";
import { TriggerPayoutModal } from "@/components/finance/TriggerPayoutModal";
import { UssdMockModal } from "@/components/farmer/UssdMockModal";
import { Button } from "@/components/ui/button";
import {
  IconBuildingBank,
  IconShieldCheck,
  IconSend,
  IconDeviceMobile,
} from "@tabler/icons-react";

export default function FinancePage() {
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [isSettled, setIsSettled] = useState(false);
  const [isUssdModalOpen, setIsUssdModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenPayout = () => setIsPayoutModalOpen(true);
    const handlePayoutDisbursed = () => {
      setIsSettled(true);
      setTimeout(() => setIsUssdModalOpen(true), 700);
    };
    const handleOpenUssd = () => setIsUssdModalOpen(true);

    window.addEventListener("carbontensor:open-payout-modal", handleOpenPayout);
    window.addEventListener("carbontensor:payout-disbursed", handlePayoutDisbursed);
    window.addEventListener("carbontensor:open-ussd", handleOpenUssd);

    const checkUssdParam = () => {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        if (params.get("modal") === "ussd" || params.get("view") === "farmer") {
          setIsUssdModalOpen(true);
        }
      }
    };
    queueMicrotask(checkUssdParam);
    window.addEventListener("popstate", checkUssdParam);

    return () => {
      window.removeEventListener("carbontensor:open-payout-modal", handleOpenPayout);
      window.removeEventListener("carbontensor:payout-disbursed", handlePayoutDisbursed);
      window.removeEventListener("carbontensor:open-ussd", handleOpenUssd);
      window.removeEventListener("popstate", checkUssdParam);
    };
  }, []);

  return (
    <PortalShell
      roleBadge="Disbursement Officer"
      cooperativeName="Kebbi Green Rice Growers Union"
    >
      <div className="flex flex-col gap-6">
        <PortalBreadcrumbHeader
          breadcrumb="Finance & Payouts"
          title="Smallholder Carbon Dividend Disbursement Portal"
          description="Programmatic 70/15/15 revenue distribution conditioned on verified AWD aeration cycles via Access Bank Sandbox (Simulated)."
          meta="Argungu Branch • Account #0192847120"
          tabs={[
            { label: "Spatial & Plots", href: "/dashboard" },
            { label: "MRV Verifier Audit", href: "/verifier" },
            { label: "Finance & Payouts", href: "/finance", active: true },
          ]}
          actions={
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsUssdModalOpen(true)}
              >
                <IconDeviceMobile size={14} stroke={1.5} />
                <span>View Farmer SMS</span>
              </Button>
              <Link
                href="/verifier"
                className="h-8 px-3 rounded-control border border-border bg-card hover:bg-muted text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-brand"
              >
                <IconShieldCheck size={14} stroke={1.5} className="text-brand" />
                <span>Audit Dossier</span>
              </Link>
              <Button
                variant="accent"
                size="sm"
                onClick={() => setIsPayoutModalOpen(true)}
              >
                <IconSend size={14} stroke={1.5} />
                <span>Simulate Buyer Settlement</span>
              </Button>
            </>
          }
        />

        {/* Compact Inline Escrow Summary Strip */}
        <div className="rounded-card border border-border bg-card px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono tabular-nums">
            <div>
              <span className="text-subtle mr-1.5">Buyer Escrow:</span>
              <span className="font-medium text-foreground">$10,000 USD (₦16.00M est.)</span>
            </div>
            <div>
              <span className="text-subtle mr-1.5">Farmer Share (70%):</span>
              <span className="font-medium text-brand">₦11,200,000</span>
            </div>
            <div>
              <span className="text-subtle mr-1.5">Coop / MRV (15% / 15%):</span>
              <span className="font-medium text-foreground">₦2,400,000 each</span>
            </div>
          </div>
          <span className="text-[11px] font-mono text-subtle">
            Access Bank Sandbox (Simulated)
          </span>
        </div>

        {/* Primary Surface: Payments Ledger */}
        <section id="payments-ledger-table" aria-label="Access Bank Sandbox Payments Ledger">
          <PaymentsLedgerTable onDisbursementComplete={() => setIsSettled(true)} />
        </section>

        {/* Supporting Surface: 70/15/15 Split Visualizer */}
        <section id="split" aria-label="Revenue Split Model Visualizer">
          <SplitVisualizer isTriggered={isSettled} />
        </section>

        <div className="bg-card border border-border rounded-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <IconBuildingBank size={15} stroke={1.5} className="text-brand shrink-0" />
            <span>
              All transactions executed on Access Bank Sandbox (Simulated). No actual fiat or token transfers occur.
            </span>
          </div>
          <span className="font-mono text-[11px] text-subtle">
            Protocol: Smallholder 70% Direct Pass-Through
          </span>
        </div>
      </div>

      <TriggerPayoutModal
        isOpen={isPayoutModalOpen}
        onClose={() => setIsPayoutModalOpen(false)}
        onSettlementComplete={() => setIsSettled(true)}
      />

      <UssdMockModal
        isOpen={isUssdModalOpen}
        onClose={() => setIsUssdModalOpen(false)}
      />
    </PortalShell>
  );
}
