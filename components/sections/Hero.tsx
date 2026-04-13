"use client";

import { motion } from "framer-motion";
import { ArrowDown, BarChart3, Scan, ShoppingBag, Wheat } from "lucide-react";
import Button from "@/components/ui/Button";

const moduleIcons = [
  { Icon: Scan, color: "#00E5A0", label: "Scanner", delay: 0 },
  { Icon: ShoppingBag, color: "#3B82F6", label: "Marketplace", delay: 0.5 },
  { Icon: Wheat, color: "#F5A623", label: "Food Waste", delay: 1 },
  { Icon: BarChart3, color: "#8B5CF6", label: "Supply Chain", delay: 1.5 },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="mesh-bg" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface/50 px-4 py-2 text-xs font-medium text-ash"
        >
          <span className="h-2 w-2 rounded-full bg-teal animate-pulse" />
          AI-Powered Circular Economy Platform
        </motion.div>

        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Caraga&apos;s Waste,
          <br />
          <span className="gradient-text">Reimagined.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mb-10 max-w-2xl text-lg leading-relaxed text-ash md:text-xl"
        >
          One platform connecting waste generators, recyclers, businesses, and
          LGUs to turn environmental problems into circular resource
          opportunities through AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Button variant="primary" size="lg" href="#architecture">
            See How It Works
          </Button>
          <Button variant="outline" size="lg" href="/scanner">
            Try the Demo
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 flex items-center gap-8 md:gap-12"
        >
          {moduleIcons.map(({ Icon, color, label, delay }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 + delay * 0.3 }}
              className="group flex cursor-default flex-col items-center gap-2"
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: `${color}15`,
                  border: `1px solid ${color}30`,
                }}
              >
                <Icon size={24} style={{ color }} />
              </div>
              <span className="hidden text-xs font-medium text-ash sm:block">
                {label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown size={20} className="text-ash/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
