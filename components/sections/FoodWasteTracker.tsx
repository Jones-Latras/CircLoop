"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Leaf, TrendingUp, Wheat } from "lucide-react";
import ModuleTag from "@/components/ui/ModuleTag";
import ModuleSectionAura from "@/components/ui/ModuleSectionAura";

const weekData = [
  { day: "Mon", actual: 12, forecast: null },
  { day: "Tue", actual: 18, forecast: null },
  { day: "Wed", actual: 9, forecast: null },
  { day: "Thu", actual: 22, forecast: null },
  { day: "Fri", actual: 15, forecast: null },
  { day: "Sat", actual: 28, forecast: null },
  { day: "Sun", actual: 20, forecast: null },
];

const forecastData = [
  { day: "Mon", actual: null, forecast: 14 },
  { day: "Tue", actual: null, forecast: 16 },
  { day: "Wed", actual: null, forecast: 11 },
  { day: "Thu", actual: null, forecast: 35 },
  { day: "Fri", actual: null, forecast: 42 },
  { day: "Sat", actual: null, forecast: 38 },
  { day: "Sun", actual: null, forecast: 25 },
];

const partners = [
  { name: "Barangay Composting Hub", type: "Composting", distance: "1.2 km", code: "CMP" },
  { name: "Diaz Biogas Facility", type: "Biogas", distance: "3.8 km", code: "BIO" },
  { name: "Rivera Farm, Buenavista", type: "Animal Feed", distance: "6.1 km", code: "FARM" },
];

export default function FoodWasteTracker() {
  const [view, setView] = useState<"actual" | "forecast">("actual");
  const data = view === "actual" ? weekData : forecastData;
  const maxVal = Math.max(...data.map((item) => item.actual ?? item.forecast ?? 0));

  return (
    <section
      id="food-waste-tracker"
      aria-labelledby="food-waste-tracker-title"
      className="relative overflow-hidden py-section-sm md:py-section"
    >
      <ModuleSectionAura tone="amber" side="left" />
      <div className="section-divider mb-20" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <ModuleTag module={3} className="mb-4" />
            <h2
              id="food-waste-tracker-title"
              className="mb-6 mt-3 text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              Food Waste
              <br />
              <span className="text-amber">Tracker</span>
            </h2>
            <p className="mb-8 leading-relaxed text-ash">
              Restaurants and households log daily food waste. The demo predicts
              when waste will spike so operators can reduce waste at the source
              and route surplus to farms, composting, and biogas.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Wheat,
                  text: "Log food waste by category, from spoiled produce to leftovers.",
                },
                {
                  icon: TrendingUp,
                  text: "AI forecasting highlights likely waste spikes before they happen.",
                },
                {
                  icon: Leaf,
                  text: "Surplus is redirected to composting, biogas, and local farms.",
                },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-amber/20 bg-amber/10">
                    <Icon size={16} className="text-amber" />
                  </div>
                  <span className="text-sm text-ash-light">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl border border-surface-border bg-surface p-6 md:p-8"
          >
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs font-medium uppercase tracking-wider text-ash">
                Weekly Food Waste (kg)
              </div>
              <div className="flex rounded-lg border border-surface-border bg-surface-raised p-0.5">
                <button
                  onClick={() => setView("actual")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                    view === "actual"
                      ? "bg-amber/20 text-amber"
                      : "text-ash hover:text-offwhite"
                  }`}
                >
                  This Week
                </button>
                <button
                  onClick={() => setView("forecast")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                    view === "forecast"
                      ? "bg-amber/20 text-amber"
                      : "text-ash hover:text-offwhite"
                  }`}
                >
                  AI Forecast
                </button>
              </div>
            </div>

            <div className="mb-2 flex h-48 items-end gap-2">
              {data.map((item, index) => {
                const value = item.actual ?? item.forecast ?? 0;
                const height = (value / maxVal) * 100;
                const isHighAlert = view === "forecast" && value > 30;

                return (
                  <div key={item.day} className="flex flex-1 flex-col items-center gap-1">
                    <span className="text-[10px] tabular-nums text-ash">{value}</span>
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.08 }}
                      className={`relative w-full rounded-t-lg ${
                        view === "forecast"
                          ? isHighAlert
                            ? "bg-gradient-to-t from-amber to-red-400"
                            : "bg-gradient-to-t from-amber/30 to-amber/60"
                          : "bg-gradient-to-t from-teal/30 to-teal/70"
                      }`}
                      style={{ minHeight: "4px" }}
                    >
                      {isHighAlert && (
                        <AlertTriangle
                          size={12}
                          className="absolute -top-4 left-1/2 -translate-x-1/2 text-red-400"
                        />
                      )}
                    </motion.div>
                    <span className="text-[10px] text-ash">{item.day}</span>
                  </div>
                );
              })}
            </div>

            {view === "forecast" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-lg border border-amber/20 bg-amber/10 p-3"
              >
                <div className="mb-1 flex items-center gap-2">
                  <AlertTriangle size={14} className="text-amber" />
                  <span className="text-xs font-semibold text-amber">
                    AI Prediction Alert
                  </span>
                </div>
                <p className="text-xs text-ash-light">
                  Holiday weekend detected for Apr 18-20. Food waste is predicted
                  to surge by 85 percent. Consider reducing perishable stock
                  orders by 30 percent.
                </p>
              </motion.div>
            )}

            <div className="mt-6 border-t border-surface-border pt-6">
              <div className="mb-3 text-xs font-medium uppercase tracking-wider text-ash">
                Nearby Partners
              </div>
              <div className="space-y-2">
                {partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex items-center gap-3 rounded-lg border border-surface-border bg-surface-raised p-3 transition-colors hover:border-amber/20"
                  >
                    <span className="text-xs font-semibold text-amber">
                      {partner.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-offwhite">
                        {partner.name}
                      </p>
                      <p className="text-xs text-ash">{partner.type}</p>
                    </div>
                    <span className="flex-shrink-0 text-xs text-ash">
                      {partner.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
