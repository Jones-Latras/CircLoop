"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, BarChart3, Eye, Network } from "lucide-react";
import ModuleTag from "@/components/ui/ModuleTag";
import TypewriterText from "@/components/ui/TypewriterText";
import ModuleSectionAura from "@/components/ui/ModuleSectionAura";

const provinces = [
  { name: "Agusan del Norte", inflow: 245, outflow: 180, efficiency: 73 },
  { name: "Agusan del Sur", inflow: 120, outflow: 95, efficiency: 79 },
  { name: "Surigao del Norte", inflow: 310, outflow: 198, efficiency: 64 },
  { name: "Surigao del Sur", inflow: 88, outflow: 71, efficiency: 81 },
  { name: "Dinagat Islands", inflow: 42, outflow: 22, efficiency: 52 },
];

const flowNodes = [
  { id: "gen", label: "Waste Generators", x: 5, y: 30, color: "#8A9A96" },
  { id: "col", label: "Collectors", x: 30, y: 15, color: "#00E5A0" },
  { id: "proc", label: "Processors", x: 55, y: 30, color: "#3B82F6" },
  { id: "mfr", label: "Manufacturers", x: 80, y: 15, color: "#8B5CF6" },
  { id: "cmp", label: "Composters", x: 30, y: 55, color: "#F5A623" },
  { id: "farm", label: "Farms", x: 55, y: 60, color: "#00E5A0" },
  { id: "land", label: "Landfill alert", x: 80, y: 55, color: "#EF4444" },
];

const flowConnections = [
  { from: "gen", to: "col", volume: "high" },
  { from: "gen", to: "land", volume: "high" },
  { from: "col", to: "proc", volume: "med" },
  { from: "col", to: "cmp", volume: "low" },
  { from: "proc", to: "mfr", volume: "med" },
  { from: "cmp", to: "farm", volume: "low" },
];

const aiReport = `Supply Chain Inefficiency Report - Caraga Region

Critical finding: 30 tons of mixed scrap metal are available in Butuan City, but the nearest active buyer is 187 km away in Surigao del Norte.

Dinagat Islands shows the lowest efficiency at 52 percent because recyclable outflow is constrained by logistics costs.

Opportunity: Agusan del Sur has composting capacity that can absorb redirected organic waste from Butuan.

Policy recommendation: Incentivize inter-municipal material transfer agreements to reduce geographic friction.`;

export default function SupplyChain() {
  const [showReport, setShowReport] = useState(false);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setShowReport(false);

    setTimeout(() => {
      setGenerating(false);
      setShowReport(true);
    }, 1500);
  };

  return (
    <section
      id="supply-chain"
      aria-labelledby="supply-chain-title"
      className="relative overflow-hidden py-section-sm md:py-section"
    >
      <ModuleSectionAura tone="purple" side="right" />
      <div className="section-divider mb-20" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:order-2"
          >
            <ModuleTag module={4} className="mb-4" />
            <h2
              id="supply-chain-title"
              className="mb-6 mt-3 text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              Supply Chain
              <br />
              <span className="text-purple">Dashboard</span>
            </h2>
            <p className="mb-8 leading-relaxed text-ash">
              The LGU command center visualizes material flow across Caraga in
              real time, flags inefficiencies, and generates policy-oriented
              insights.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Network,
                  text: "Real-time material flow visualization across all provinces.",
                },
                {
                  icon: AlertCircle,
                  text: "Automatic inefficiency detection and AI alerts.",
                },
                {
                  icon: Eye,
                  text: "Region-wide oversight for municipal waste planning.",
                },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-purple/20 bg-purple/10">
                    <Icon size={16} className="text-purple" />
                  </div>
                  <span className="text-sm text-ash-light">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl border border-surface-border bg-surface p-6 md:p-8 lg:order-1"
          >
            <div className="mb-4 text-xs font-medium uppercase tracking-wider text-ash">
              LGU Dashboard Demo
            </div>

            <div className="mb-6 h-44 overflow-hidden rounded-xl border border-surface-border bg-forest p-4">
              <svg className="h-full w-full" viewBox="0 0 100 70">
                {flowConnections.map((connection, index) => {
                  const from = flowNodes.find((node) => node.id === connection.from)!;
                  const to = flowNodes.find((node) => node.id === connection.to)!;

                  return (
                    <motion.line
                      key={`${connection.from}-${connection.to}`}
                      x1={`${from.x + 5}%`}
                      y1={`${from.y}%`}
                      x2={`${to.x}%`}
                      y2={`${to.y}%`}
                      stroke={to.id === "land" ? "#EF444440" : "#243B33"}
                      strokeWidth={connection.volume === "high" ? 1.5 : 0.8}
                      strokeDasharray={to.id === "land" ? "3 2" : "none"}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.15 }}
                    />
                  );
                })}

                {flowNodes.map((node, index) => (
                  <motion.g
                    key={node.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <circle
                      cx={`${node.x + 2}%`}
                      cy={`${node.y}%`}
                      r="3"
                      fill={`${node.color}30`}
                      stroke={node.color}
                      strokeWidth={0.5}
                    />
                    <text
                      x={`${node.x + 2}%`}
                      y={`${node.y + 8}%`}
                      textAnchor="middle"
                      fill="#8A9A96"
                      fontSize="3"
                      fontFamily="Inter, sans-serif"
                    >
                      {node.label}
                    </text>
                  </motion.g>
                ))}
              </svg>
            </div>

            <div className="mb-6 overflow-x-auto">
              <div className="min-w-[320px] space-y-2">
                <div className="mb-1 grid grid-cols-4 px-3 text-[10px] uppercase tracking-wider text-ash">
                  <span>Province</span>
                  <span className="text-right">In</span>
                  <span className="text-right">Out</span>
                  <span className="text-right">Efficiency</span>
                </div>
                {provinces.map((province) => (
                  <div
                    key={province.name}
                    className="grid grid-cols-4 items-center rounded-lg px-3 py-2 text-sm transition-colors hover:bg-surface-raised"
                  >
                    <span className="truncate text-xs font-medium text-offwhite">
                      {province.name}
                    </span>
                    <span className="text-right text-xs text-ash">
                      {province.inflow}
                    </span>
                    <span className="text-right text-xs text-ash">
                      {province.outflow}
                    </span>
                    <div className="flex items-center justify-end gap-2">
                      <div className="h-1.5 w-12 overflow-hidden rounded-full bg-surface-border">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${province.efficiency}%`,
                            backgroundColor:
                              province.efficiency > 75
                                ? "#00E5A0"
                                : province.efficiency > 60
                                  ? "#F5A623"
                                  : "#EF4444",
                          }}
                        />
                      </div>
                      <span
                        className="text-xs font-medium"
                        style={{
                          color:
                            province.efficiency > 75
                              ? "#00E5A0"
                              : province.efficiency > 60
                                ? "#F5A623"
                                : "#EF4444",
                        }}
                      >
                        {province.efficiency}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-purple/30 bg-purple/10 py-3 text-sm font-medium text-purple transition-all hover:bg-purple/20"
            >
              <BarChart3 size={16} />
              {generating ? "Generating report..." : "Generate AI Report"}
            </button>

            {showReport && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-xl border border-purple/20 bg-forest p-5"
              >
                <div className="whitespace-pre-line text-sm leading-relaxed text-ash-light">
                  <TypewriterText text={aiReport} speed={6} />
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
