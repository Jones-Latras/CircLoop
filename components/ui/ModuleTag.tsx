"use client";

import { cn } from "@/lib/utils";

interface ModuleTagProps {
  module: 1 | 2 | 3 | 4;
  label?: string;
  className?: string;
}

const moduleConfig = {
  1: {
    color: "bg-teal/15 text-teal border-teal/30",
    defaultLabel: "Waste Classification",
  },
  2: {
    color: "bg-blue/15 text-blue border-blue/30",
    defaultLabel: "Resource Exchange",
  },
  3: {
    color: "bg-amber/15 text-amber border-amber/30",
    defaultLabel: "Food Circularity",
  },
  4: {
    color: "bg-purple/15 text-purple border-purple/30",
    defaultLabel: "Supply Efficiency",
  },
};

export default function ModuleTag({
  module,
  label,
  className,
}: ModuleTagProps) {
  const config = moduleConfig[module];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium font-body",
        config.color,
        className
      )}
    >
      <span className="font-semibold">Module {module}</span>
      <span className="opacity-60">/</span>
      <span>{label || config.defaultLabel}</span>
    </span>
  );
}
