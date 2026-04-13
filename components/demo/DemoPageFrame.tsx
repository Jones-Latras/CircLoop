import type { ReactNode } from "react";
import DemoPageNav from "@/components/demo/DemoPageNav";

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
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-6">
          <div className="sticky top-4 z-40 mb-12">
            <DemoPageNav module={module} />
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
