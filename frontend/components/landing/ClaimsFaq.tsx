"use client";

import { useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface FaqItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Does CarbonTensor issue or trade carbon credits directly?",
    a: "No. CarbonTensor is a digital MRV data infrastructure layer, not a carbon registry or brokerage. We aggregate ground sensor telemetry, process remote-sensing data, and assemble verifiable evidence dossiers. Official validation, credit issuance, and registry listing remain under the authority of accredited independent bodies (VVBs) and recognized registries like Verra and Gold Standard.",
  },
  {
    q: "How does satellite radar cross-check ground sensor readings?",
    a: "We ingest Synthetic Aperture Radar (SAR) backscatter data from the European Space Agency's Sentinel-1 satellite constellation. Radar wavelengths penetrate cloud cover and reflect differently off standing surface water versus drained soil, providing an objective secondary check against sensor tampering or continuous flooding violations.",
  },
  {
    q: "How does Alternate Wetting and Drying (AWD) affect rice yield?",
    a: "Peer-reviewed agronomic research conducted by AfricaRice and IRRI demonstrates that draining fields down to -15 cm before re-flooding preserves root-zone soil moisture, maintains harvest yields, and lowers irrigation diesel pumping expenses.",
  },
  {
    q: "How are payments disbursed to rural farmers without smartphones?",
    a: "Cooperative field agents conduct GPS plot onboarding and install stationary sensors. Farmers receive drainage reminders and payout notifications over basic feature phones via SMS and USSD (*384*22#), with payouts routed to registered accounts via Access Bank Sandbox (Simulated) rails.",
  },
  {
    q: "Why are all monetary and carbon metrics marked as estimates?",
    a: "Carbon accounting standards prohibit claiming certified carbon assets before third-party VVB verification and formal registry issuance. Until audit completion, all avoided methane figures carry tCO₂e (est.) qualification and banking flows remain clearly marked as simulated.",
  },
];

export function ClaimsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 bg-background border-b border-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <Reveal className="text-center flex flex-col gap-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-[1.2]">
            Scientific standards, governance, and platform boundaries.
          </h2>
          <p className="text-base font-normal text-muted-foreground leading-relaxed">
            Clear separation between field telemetry collection, independent third-party audit, and registry issuance.
          </p>
        </Reveal>

        <Reveal delayMs={60} className="border-t border-border">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={item.q} className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-control group"
                >
                  <span className="text-sm sm:text-base font-medium text-foreground transition-brand group-hover:text-brand">
                    {item.q}
                  </span>
                  <IconChevronDown
                    size={16}
                    stroke={1.5}
                    className={cn(
                      "text-muted-foreground shrink-0 transition-transform duration-base ease-brand",
                      isOpen && "rotate-180 text-brand"
                    )}
                  />
                </button>
                <div
                  id={panelId}
                  data-open={isOpen}
                  aria-hidden={!isOpen}
                  className="accordion-grid"
                >
                  <div className="accordion-inner">
                    <div className="pb-5 text-sm text-muted-foreground leading-relaxed">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
