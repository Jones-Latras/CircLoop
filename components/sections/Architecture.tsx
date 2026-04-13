"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { Scan, ShoppingBag, Wheat, BarChart3, Brain } from "lucide-react";

const modules = [
  { id: 1, label: "Smart Waste Scanner", icon: Scan, color: "#00E5A0", stakeholders: ["Citizens", "LGUs"] },
  { id: 2, label: "Resource Marketplace", icon: ShoppingBag, color: "#3B82F6", stakeholders: ["Businesses", "Recyclers"] },
  { id: 3, label: "Food Waste Tracker", icon: Wheat, color: "#F5A623", stakeholders: ["Citizens", "Businesses"] },
  { id: 4, label: "Supply Chain Tracker", icon: BarChart3, color: "#8B5CF6", stakeholders: ["LGUs", "Businesses"] },
];

export default function Architecture() {
  const [activeModule, setActiveModule] = useState<number | null>(null);

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-title"
      className="py-section-sm md:py-section relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>Platform Architecture</SectionLabel>
          <h2
            id="architecture-title"
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4"
          >
            How It All <span className="gradient-text">Connects</span>
          </h2>
          <p className="text-ash mt-4 max-w-xl mx-auto">
            Four AI-powered modules feed into a central intelligence hub,
            serving every stakeholder in Caraga&apos;s circular economy.
          </p>
        </div>

        {/* Architecture diagram */}
        <div className="relative max-w-3xl mx-auto">
          {/* Central hub */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative mx-auto w-64 h-64 md:w-80 md:h-80"
          >
            {/* Rings */}
            <div className="absolute inset-0 rounded-full border border-surface-border opacity-30" />
            <div className="absolute inset-4 rounded-full border border-surface-border opacity-20" />
            <div className="absolute inset-8 rounded-full border border-teal/20" />

            {/* Core */}
            <div className="absolute inset-12 md:inset-16 rounded-full bg-surface-raised border border-teal/30 flex flex-col items-center justify-center glow-teal">
              <Brain size={32} className="text-teal mb-2" />
              <span className="text-xs font-semibold text-teal font-display">AI CORE</span>
              <span className="text-[10px] text-ash mt-1">HUB</span>
            </div>

            {/* Module nodes on the ring */}
            {modules.map((mod, i) => {
              const angle = (i * 90 - 45) * (Math.PI / 180);
              const radius = 45; // percentage
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              const isActive = activeModule === mod.id;

              return (
                <motion.button
                  key={mod.id}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                  onClick={() => setActiveModule(isActive ? null : mod.id)}
                  className="absolute w-14 h-14 md:w-16 md:h-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  {/* Connection line */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
                    style={{ overflow: "visible" }}
                  >
                    <line
                      x1="50%"
                      y1="50%"
                      x2="50%"
                      y2="50%"
                      stroke={mod.color}
                      strokeWidth={1}
                      strokeDasharray="4 4"
                    />
                  </svg>

                  <div
                    className="w-full h-full rounded-2xl flex items-center justify-center transition-all duration-300"
                    style={{
                      backgroundColor: isActive ? `${mod.color}25` : `${mod.color}10`,
                      border: `1px solid ${isActive ? mod.color : `${mod.color}30`}`,
                      boxShadow: isActive ? `0 0 20px ${mod.color}30` : "none",
                      transform: isActive ? "scale(1.15)" : "scale(1)",
                    }}
                  >
                    <mod.icon size={22} style={{ color: mod.color }} />
                  </div>

                  {/* Label */}
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap text-[10px] md:text-xs font-medium transition-colors"
                    style={{ color: isActive ? mod.color : "#8A9A96" }}
                  >
                    {mod.label}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Active module info */}
          <div className="mt-20 min-h-[60px] text-center">
            {activeModule && (
              <motion.div
                key={activeModule}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-ash"
              >
                <span className="font-semibold text-offwhite">
                  {modules[activeModule - 1].label}
                </span>{" "}
                serves{" "}
                <span className="text-teal">
                  {modules[activeModule - 1].stakeholders.join(" & ")}
                </span>
              </motion.div>
            )}
            {!activeModule && (
              <p className="text-sm text-ash/60">Click a module to see which stakeholders it serves</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
