"use client";

import { useState } from "react";
import { AlertTriangle, Building2, Sparkles } from "lucide-react";
import TypewriterText from "@/components/ui/TypewriterText";

const provinces = [
  { province: "Agusan del Norte", recovery: 73, alerts: 2, transfer: "Northbound sorting capacity stable" },
  { province: "Agusan del Sur", recovery: 79, alerts: 1, transfer: "Composting capacity underused" },
  { province: "Surigao del Norte", recovery: 64, alerts: 4, transfer: "Metal buyer concentration causing delay" },
  { province: "Surigao del Sur", recovery: 81, alerts: 1, transfer: "Stable outbound paper flow" },
  { province: "Dinagat Islands", recovery: 52, alerts: 5, transfer: "High logistics friction to active processors" },
];

const report = `Policy signal summary:

- Dinagat Islands is the highest-risk corridor due to transport cost and low collector density.
- Surigao del Norte needs one additional metal consolidation point to shorten the route to processors.
- Agusan del Sur can absorb more organic flow immediately through underused composting infrastructure.

Recommended action:
Launch a pilot inter-municipal transfer agreement between Butuan, Dinagat, and Surigao processors for mixed recyclables over the next 60 days.`;

export default function SupplyDemo() {
  const [showReport, setShowReport] = useState(false);

  return (
    <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="space-y-6">
        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-purple/30 bg-purple/10 p-3 text-purple">
              <Building2 size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Province-Level Dashboard</h2>
              <p className="text-sm text-ash">
                Recovery performance and material transfer pressure by province
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {provinces.map((province) => (
              <div
                key={province.province}
                className="rounded-2xl border border-surface-border bg-surface-raised p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold text-offwhite">
                      {province.province}
                    </p>
                    <p className="mt-2 text-sm text-ash">{province.transfer}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.18em] text-ash">
                      Recovery
                    </p>
                    <p className="mt-1 text-2xl font-bold text-purple">
                      {province.recovery}%
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-border">
                    <div
                      className="h-full rounded-full bg-purple"
                      style={{ width: `${province.recovery}%` }}
                    />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-red-400/30 bg-red-400/10 px-2.5 py-1 text-xs text-red-300">
                    <AlertTriangle size={12} />
                    {province.alerts} alerts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ash">
            Material Flow Snapshot
          </p>
          <svg viewBox="0 0 700 360" className="w-full">
            <defs>
              <linearGradient id="flow-a" x1="0%" x2="100%">
                <stop offset="0%" stopColor="#00E5A0" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
              <linearGradient id="flow-b" x1="0%" x2="100%">
                <stop offset="0%" stopColor="#F5A623" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <rect x="30" y="40" width="150" height="70" rx="24" fill="#162820" stroke="#243B33" />
            <rect x="275" y="30" width="160" height="90" rx="28" fill="#162820" stroke="#243B33" />
            <rect x="520" y="45" width="150" height="70" rx="24" fill="#162820" stroke="#243B33" />
            <rect x="275" y="210" width="160" height="90" rx="28" fill="#162820" stroke="#243B33" />
            <rect x="520" y="225" width="150" height="70" rx="24" fill="#162820" stroke="#243B33" />

            <text x="105" y="83" textAnchor="middle" fill="#E8EFEC" fontSize="24" fontFamily="Inter, sans-serif">Generators</text>
            <text x="355" y="83" textAnchor="middle" fill="#E8EFEC" fontSize="24" fontFamily="Inter, sans-serif">Collectors</text>
            <text x="595" y="88" textAnchor="middle" fill="#E8EFEC" fontSize="24" fontFamily="Inter, sans-serif">Processors</text>
            <text x="355" y="262" textAnchor="middle" fill="#E8EFEC" fontSize="24" fontFamily="Inter, sans-serif">Compost</text>
            <text x="595" y="268" textAnchor="middle" fill="#E8EFEC" fontSize="24" fontFamily="Inter, sans-serif">Landfill</text>

            <path d="M180 75 C225 75, 235 75, 275 75" stroke="url(#flow-a)" strokeWidth="16" fill="none" strokeLinecap="round" />
            <path d="M435 75 C475 75, 490 78, 520 78" stroke="url(#flow-a)" strokeWidth="16" fill="none" strokeLinecap="round" />
            <path d="M355 120 C355 145, 355 180, 355 210" stroke="url(#flow-b)" strokeWidth="18" fill="none" strokeLinecap="round" />
            <path d="M435 255 C485 255, 495 255, 520 255" stroke="#EF4444" strokeWidth="14" fill="none" strokeDasharray="12 10" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <div className="mb-4 flex items-center gap-2 text-purple">
            <Sparkles size={18} />
            <span className="text-sm font-semibold">AI Policy Report</span>
          </div>
          <button
            onClick={() => setShowReport(true)}
            className="rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white"
          >
            Generate AI Report
          </button>
          <div className="mt-6 whitespace-pre-line text-sm leading-7 text-ash-light">
            {showReport ? (
              <TypewriterText text={report} speed={10} />
            ) : (
              "Generate the report to simulate a policy recommendation for LGU stakeholders."
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
