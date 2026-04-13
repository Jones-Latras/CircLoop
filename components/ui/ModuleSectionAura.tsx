"use client";

import { motion } from "framer-motion";

type AuraTone = "teal" | "blue" | "amber" | "purple";
type AuraSide = "left" | "right";

const toneConfig: Record<
  AuraTone,
  { primary: string; secondary: string; rail: string }
> = {
  teal: {
    primary: "rgba(0, 229, 160, 0.18)",
    secondary: "rgba(59, 130, 246, 0.12)",
    rail: "rgba(0, 229, 160, 0.14)",
  },
  blue: {
    primary: "rgba(59, 130, 246, 0.18)",
    secondary: "rgba(0, 229, 160, 0.1)",
    rail: "rgba(59, 130, 246, 0.14)",
  },
  amber: {
    primary: "rgba(245, 166, 35, 0.18)",
    secondary: "rgba(0, 229, 160, 0.1)",
    rail: "rgba(245, 166, 35, 0.14)",
  },
  purple: {
    primary: "rgba(139, 92, 246, 0.18)",
    secondary: "rgba(59, 130, 246, 0.1)",
    rail: "rgba(139, 92, 246, 0.14)",
  },
};

interface ModuleSectionAuraProps {
  tone: AuraTone;
  side?: AuraSide;
}

export default function ModuleSectionAura({
  tone,
  side = "left",
}: ModuleSectionAuraProps) {
  const config = toneConfig[tone];
  const primaryPosition =
    side === "left" ? "-left-28 md:-left-10" : "-right-28 md:-right-10";
  const secondaryPosition =
    side === "left" ? "right-[-18%]" : "left-[-18%]";

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.75, ease: "easeOut" }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className={`absolute top-10 h-72 w-72 rounded-full blur-3xl ${primaryPosition}`}
        style={{
          background: `radial-gradient(circle, ${config.primary} 0%, transparent 72%)`,
        }}
      />
      <div
        className={`absolute bottom-0 h-80 w-80 rounded-full blur-3xl ${secondaryPosition}`}
        style={{
          background: `radial-gradient(circle, ${config.secondary} 0%, transparent 75%)`,
        }}
      />
      <div
        className="absolute inset-x-[8%] top-1/2 h-px -translate-y-1/2"
        style={{
          background: `linear-gradient(90deg, transparent, ${config.rail}, transparent)`,
        }}
      />
    </motion.div>
  );
}
