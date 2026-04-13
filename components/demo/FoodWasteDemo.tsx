"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { BarChart3, Leaf, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const CaragaMap = dynamic(() => import("@/components/demo/CaragaMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[280px] items-center justify-center rounded-2xl border border-surface-border bg-surface-raised text-sm text-ash">
      Loading map...
    </div>
  ),
});

const initialLogs = [
  { day: "Mon", waste: 18 },
  { day: "Tue", waste: 24 },
  { day: "Wed", waste: 14 },
  { day: "Thu", waste: 28 },
  { day: "Fri", waste: 19 },
];

const partnerMarkers = [
  { name: "Barangay Composting Hub", coords: [8.9406, 125.5184] as [number, number], detail: "Organic waste composting partner." },
  { name: "Diaz Biogas Facility", coords: [8.9907, 125.4762] as [number, number], detail: "Biogas digestion and slurry recovery." },
  { name: "Rivera Farm", coords: [8.9398, 125.4102] as [number, number], detail: "Animal feed and soil amendment recipient." },
];

export default function FoodWasteDemo() {
  const [category, setCategory] = useState("Prep Scraps");
  const [amount, setAmount] = useState("16");
  const [logs, setLogs] = useState(initialLogs);
  const [chartReady, setChartReady] = useState(false);

  useEffect(() => {
    setChartReady(true);
  }, []);

  const addLog = () => {
    const numericAmount = Number(amount);
    if (!numericAmount) return;

    const nextDay = `Day ${logs.length + 1}`;
    setLogs((current) => [...current, { day: nextDay, waste: numericAmount }]);
  };

  const total = useMemo(
    () => logs.reduce((sum, entry) => sum + entry.waste, 0),
    [logs]
  );
  const forecast = Math.round((total / logs.length) * 1.18);

  return (
    <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-6">
        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-amber/30 bg-amber/10 p-3 text-amber">
              <Leaf size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Daily Logging Form</h2>
              <p className="text-sm text-ash">Simulated entries for kitchen and dining waste streams</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="space-y-2 text-sm">
              <span className="text-ash">Category</span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-2xl border border-surface-border bg-surface-raised px-4 py-3 text-offwhite"
              >
                <option>Prep Scraps</option>
                <option>Plate Waste</option>
                <option>Spoilage</option>
                <option>Organic Packaging</option>
              </select>
            </label>
            <label className="space-y-2 text-sm">
              <span className="text-ash">Amount (kg)</span>
              <input
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                className="w-full rounded-2xl border border-surface-border bg-surface-raised px-4 py-3 text-offwhite"
              />
            </label>
            <div className="flex items-end">
              <button
                onClick={addLog}
                className="w-full rounded-2xl bg-amber px-4 py-3 text-sm font-semibold text-forest"
              >
                Add {category}
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <div className="mb-4 flex items-center gap-2 text-amber">
            <BarChart3 size={18} />
            <span className="text-sm font-semibold">Weekly Summary</span>
          </div>
          <div className="h-[300px] min-w-0">
            {chartReady ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={logs}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243B33" />
                  <XAxis dataKey="day" tick={{ fill: "#C4D0CB", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#C4D0CB", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: "#111F1B",
                      border: "1px solid #243B33",
                      borderRadius: "16px",
                      color: "#E8EFEC",
                    }}
                  />
                  <Bar dataKey="waste" fill="#F5A623" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center rounded-2xl border border-surface-border bg-surface-raised text-sm text-ash">
                Preparing chart...
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <div className="mb-4 flex items-center gap-2 text-amber">
            <TrendingUp size={18} />
            <span className="text-sm font-semibold">AI Forecast</span>
          </div>
          <p className="text-4xl font-bold text-offwhite">{forecast} kg</p>
          <p className="mt-3 text-sm leading-7 text-ash-light">
            Based on your current logging pattern, next week&apos;s waste is predicted to land at roughly {forecast} kg. Prep scraps are driving most of the increase, which suggests over-ordering on perishables before the weekend.
          </p>
        </div>

        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ash">
            Nearby Partner Map
          </p>
          <p className="mt-2 text-sm text-ash-light">
            Compost, feed, and biogas partners available for redirected organics
          </p>
          <div className="mt-5">
            <CaragaMap markers={partnerMarkers} zoom={10} heightClassName="h-[280px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
