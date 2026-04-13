"use client";

import Link from "next/link";
import { ArrowLeft, ChevronDown, Grid2x2 } from "lucide-react";
import { useState } from "react";
import ModuleTag from "@/components/ui/ModuleTag";
import { cn } from "@/lib/utils";

const demoLinks = [
  {
    href: "/scanner",
    label: "Scanner",
    module: 1 as const,
    activeClassName: "border-teal/50 bg-teal/12 text-teal",
  },
  {
    href: "/marketplace",
    label: "Marketplace",
    module: 2 as const,
    activeClassName: "border-blue/50 bg-blue/12 text-blue",
  },
  {
    href: "/food-waste",
    label: "Food Waste",
    module: 3 as const,
    activeClassName: "border-amber/50 bg-amber/12 text-amber",
  },
  {
    href: "/supply",
    label: "Supply Chain",
    module: 4 as const,
    activeClassName: "border-purple/50 bg-purple/12 text-purple",
  },
];

interface DemoPageNavProps {
  module: 1 | 2 | 3 | 4;
}

export default function DemoPageNav({ module }: DemoPageNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-[28px] border border-surface-border/80 bg-surface/80 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-raised/70 px-4 py-2 text-xs font-semibold text-ash transition-colors hover:border-teal/40 hover:text-teal"
        >
          <ArrowLeft size={14} />
          <span>Landing Page</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-raised/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-ash transition-colors hover:border-offwhite/15 hover:text-offwhite lg:hidden"
          aria-expanded={isOpen}
          aria-controls="demo-module-nav"
        >
          <Grid2x2 size={14} />
          Modules
          <ChevronDown
            size={14}
            className={cn("transition-transform", isOpen && "rotate-180")}
          />
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:min-w-0 lg:flex-1">
          <ModuleTag module={module} />
          <div className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ash lg:flex">
            <Grid2x2 size={14} />
            <span>Module Demos</span>
          </div>
        </div>

        <nav
          id="demo-module-nav"
          aria-label="Demo modules"
          className={cn(
            "grid grid-cols-2 gap-2 lg:min-w-[520px] lg:grid lg:grid-cols-4",
            !isOpen && "hidden lg:grid"
          )}
        >
          {demoLinks.map((link) => {
            const isActive = link.module === module;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "rounded-2xl border px-3 py-3 text-center text-sm font-semibold transition-all duration-200",
                  "border-surface-border bg-surface-raised/60 text-ash hover:border-offwhite/15 hover:bg-surface-raised hover:text-offwhite",
                  isActive && link.activeClassName
                )}
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] opacity-60">
                  M{link.module}
                </span>
                <span className="mt-1 block leading-tight">{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
