import Link from "next/link";
import type { ReactNode } from "react";
import ModuleTag from "@/components/ui/ModuleTag";

const demoLinks = [
  { href: "/scanner", label: "Scanner" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/food-waste", label: "Food Waste" },
  { href: "/supply", label: "Supply Chain" },
];

interface DemoPageFrameProps {
  module: 1 | 2 | 3 | 4;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export default function DemoPageFrame({
  module,
  eyebrow,
  title,
  description,
  children,
}: DemoPageFrameProps) {
  return (
    <main className="min-h-screen bg-forest text-offwhite">
      <section className="border-b border-surface-border/80 bg-[radial-gradient(circle_at_top,_rgba(0,229,160,0.08),_transparent_40%),linear-gradient(180deg,_rgba(17,31,27,0.98),_rgba(13,31,26,1))]">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="rounded-full border border-surface-border bg-surface/60 px-4 py-2 text-xs font-medium text-ash transition-colors hover:border-teal/40 hover:text-teal"
              >
                Back to Landing Page
              </Link>
              <ModuleTag module={module} />
            </div>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
              {demoLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="shrink-0 rounded-full border border-surface-border px-3 py-1.5 text-xs font-medium text-ash transition-colors hover:border-teal/40 hover:text-teal"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-teal">
              {eyebrow}
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ash-light sm:text-lg">
              {description}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">{children}</section>
    </main>
  );
}
