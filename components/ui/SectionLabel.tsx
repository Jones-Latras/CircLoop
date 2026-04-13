"use client";

import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: string;
  color?: "teal" | "amber" | "blue" | "purple" | "ash";
  className?: string;
}

const colorMap = {
  teal: "text-teal",
  amber: "text-amber",
  blue: "text-blue",
  purple: "text-purple",
  ash: "text-ash",
};

export default function SectionLabel({
  children,
  color = "teal",
  className,
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "font-body text-xs font-semibold uppercase tracking-[0.2em]",
        colorMap[color],
        className
      )}
    >
      {children}
    </span>
  );
}
