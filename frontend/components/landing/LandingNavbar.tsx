"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { IconLeaf, IconArrowRight, IconMenu2, IconX } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

export function LandingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Economics & AWD", href: "#problem" },
    { label: "Architecture", href: "#how-it-works" },
    { label: "70/15/15 Split", href: "#payout-split" },
    { label: "Governance & FAQ", href: "#faq" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-brand-slow",
        isScrolled
          ? "bg-card/95 backdrop-blur-sm border-b border-border"
          : "bg-background/90 border-b border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="group flex items-center gap-2.5 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <div className="size-8 rounded-control bg-brand flex items-center justify-center text-brand-foreground transition-transform duration-fast group-hover:scale-105">
                <IconLeaf size={17} stroke={1.5} />
              </div>
              <span className="font-medium text-base tracking-tight text-foreground">
                CarbonTensor
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-pill text-[10px] font-mono font-medium uppercase tracking-wider bg-brand-muted text-brand border border-brand/20">
              AWD MRV
            </span>
          </div>

          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-7 text-xs font-medium text-muted-foreground"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative hover:text-foreground transition-brand py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <Link
              href="/auth/login"
              className="h-9 px-3.5 rounded-control text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-brand inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="group h-9 px-4 rounded-control text-xs font-medium text-brand-foreground bg-brand hover:bg-brand-hover transition-brand inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <span>Open Portal</span>
              <IconArrowRight
                size={14}
                stroke={1.5}
                className="group-hover:translate-x-0.5 transition-transform duration-fast"
              />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden size-11 rounded-control text-muted-foreground hover:text-foreground hover:bg-muted flex items-center justify-center transition-brand"
          >
            {mobileMenuOpen ? <IconX size={20} stroke={1.5} /> : <IconMenu2 size={20} stroke={1.5} />}
          </button>
        </div>

        <div
          className="md:hidden accordion-grid"
          data-open={mobileMenuOpen}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="accordion-inner">
            <div className="py-4 border-t border-border flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] px-3 rounded-control text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-brand flex items-center"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 border-t border-border grid grid-cols-2 gap-2">
                <Link
                  href="/auth/login"
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-11 rounded-control border border-border bg-card text-xs font-medium text-foreground hover:bg-muted transition-brand flex items-center justify-center"
                >
                  Sign In
                </Link>
                <Link
                  href="/dashboard"
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-11 rounded-control bg-brand text-brand-foreground hover:bg-brand-hover transition-brand text-xs font-medium flex items-center justify-center"
                >
                  Open Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
