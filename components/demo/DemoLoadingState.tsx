import Image from "next/image";
import ModuleTag from "@/components/ui/ModuleTag";

interface DemoLoadingStateProps {
  module: 1 | 2 | 3 | 4;
  label: string;
}

export default function DemoLoadingState({
  module,
  label,
}: DemoLoadingStateProps) {
  return (
    <div className="rounded-3xl border border-surface-border bg-surface p-8">
      <div className="grid items-center gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[240px] overflow-hidden rounded-3xl border border-surface-border bg-surface-raised">
          <Image
            src="/circloop-grid.svg"
            alt=""
            fill
            sizes="(max-width: 1024px) 240px, 20vw"
            className="object-cover"
          />
        </div>
        <div>
          <ModuleTag module={module} className="mb-4" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ash">
            Loading interactive demo
          </p>
          <h2 className="mt-3 text-2xl font-bold text-offwhite">{label}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-ash-light">
            The full client-side simulation is loading in a separate chunk so
            the route can paint faster and keep the initial bundle smaller.
          </p>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-surface-border">
            <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-teal via-blue to-amber" />
          </div>
        </div>
      </div>
    </div>
  );
}
