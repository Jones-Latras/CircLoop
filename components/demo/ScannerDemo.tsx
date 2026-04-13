"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Award, Camera, CheckCircle2, MapPin, Recycle, ScanLine } from "lucide-react";

const CaragaMap = dynamic(() => import("@/components/demo/CaragaMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[320px] items-center justify-center rounded-2xl border border-surface-border bg-surface-raised text-sm text-ash">
      Loading map...
    </div>
  ),
});

const presets = [
  {
    id: "pet",
    label: "PET Bottle",
    type: "PET Plastic (Type 1)",
    recyclability: 96,
    co2Impact: "0.42 kg CO2 avoided",
    instructions:
      "Rinse, remove the cap, flatten the bottle, and bring it to the nearest MRF or junk shop.",
    points: 50,
    dropoff: "Butuan City MRF",
  },
  {
    id: "ewaste",
    label: "Broken Phone",
    type: "Consumer Electronics",
    recyclability: 72,
    co2Impact: "1.8 kg CO2 avoided",
    instructions:
      "Factory-reset the device, remove cards and accessories, and route it to an e-waste collector.",
    points: 85,
    dropoff: "SM City Butuan E-Waste Booth",
  },
  {
    id: "paper",
    label: "Cardboard",
    type: "Corrugated Cardboard",
    recyclability: 91,
    co2Impact: "0.31 kg CO2 avoided",
    instructions:
      "Keep it dry, flatten the sheets, and bundle similar cardboard grades before drop-off.",
    points: 35,
    dropoff: "Nasipit Materials Recovery Center",
  },
  {
    id: "organic",
    label: "Food Scrap",
    type: "Organic Waste",
    recyclability: 64,
    co2Impact: "0.27 kg CO2 avoided",
    instructions:
      "Separate organics from packaging and redirect them to composting or feed partners.",
    points: 20,
    dropoff: "Barangay Composting Hub",
  },
  {
    id: "glass",
    label: "Glass Jar",
    type: "Clear Glass",
    recyclability: 89,
    co2Impact: "0.36 kg CO2 avoided",
    instructions:
      "Remove lids, rinse residue, and place glass in its own crate to avoid contamination.",
    points: 40,
    dropoff: "Surigao City Drop-off Station",
  },
  {
    id: "battery",
    label: "Battery Cell",
    type: "Lithium Battery",
    recyclability: 70,
    co2Impact: "0.63 kg CO2 avoided",
    instructions:
      "Tape the terminals, store in a dry container, and bring only to a certified battery collector.",
    points: 65,
    dropoff: "GreenTech E-Waste Center",
  },
];

const mapMarkers = [
  { name: "Butuan City MRF", coords: [8.9492, 125.5436] as [number, number], detail: "Primary drop-off for mixed recyclables." },
  { name: "Nasipit MRF", coords: [8.9709, 125.2942] as [number, number], detail: "Handles paper, cardboard, and PET sorting." },
  { name: "Cabadbaran Recovery Hub", coords: [9.1228, 125.5344] as [number, number], detail: "Northbound collector for households and schools." },
  { name: "Bayugan Circular Yard", coords: [8.7563, 125.7672] as [number, number], detail: "Accepts cardboard, glass, and metal." },
  { name: "Tandag Recyclables Point", coords: [9.0781, 126.1986] as [number, number], detail: "Clustered drop-off for eastern municipalities." },
  { name: "Surigao City Station", coords: [9.7845, 125.4888] as [number, number], detail: "Glass and metal recovery station." },
  { name: "SM City Butuan E-Waste Booth", coords: [8.9569, 125.5964] as [number, number], detail: "Electronics and battery collection point." },
  { name: "Barangay Composting Hub", coords: [8.9406, 125.5184] as [number, number], detail: "Organic waste and food scrap partner." },
];

export default function ScannerDemo() {
  const [selectedId, setSelectedId] = useState(presets[0].id);
  const [progress, setProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);

  const activePreset = useMemo(
    () => presets.find((preset) => preset.id === selectedId) ?? presets[0],
    [selectedId]
  );

  useEffect(() => {
    if (!isScanning) {
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          window.clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return Math.min(current + 10, 100);
      });
    }, 120);

    return () => window.clearInterval(interval);
  }, [isScanning, selectedId]);

  const handleScan = (id?: string) => {
    setProgress(0);
    if (id) {
      setSelectedId(id);
    }
    setIsScanning(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-6">
        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ash">
                Upload or Preset
              </p>
              <h2 className="mt-2 text-2xl font-bold">Waste Scanner Console</h2>
            </div>
            <button
              onClick={() => handleScan()}
              className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-sm font-semibold text-forest transition-transform hover:scale-[1.02]"
            >
              <ScanLine size={16} />
              Run Scan
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleScan(preset.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  selectedId === preset.id
                    ? "border-teal bg-teal/10"
                    : "border-surface-border bg-surface-raised hover:border-teal/30"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ash">
                  {preset.id}
                </p>
                <p className="mt-2 text-base font-semibold text-offwhite">
                  {preset.label}
                </p>
                <p className="mt-2 text-sm text-ash">{preset.type}</p>
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-surface-border bg-forest/80 p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl border border-teal/30 bg-teal/10 p-3 text-teal">
                <Camera size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-offwhite">
                  Active sample: {activePreset.label}
                </p>
                <p className="text-xs text-ash">Simulated camera inference with recycling guidance</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-full bg-surface-border">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-teal via-blue to-amber transition-all"
                style={{ width: `${isScanning ? progress : 100}%` }}
              />
            </div>
            <p className="mt-3 text-xs text-ash">
              {isScanning ? `Scanning in progress: ${progress}%` : "Latest scan complete."}
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-surface-border bg-surface p-6">
            <div className="mb-3 flex items-center gap-2 text-teal">
              <CheckCircle2 size={18} />
              <span className="text-sm font-semibold">Material Identification</span>
            </div>
            <p className="text-2xl font-bold">{activePreset.type}</p>
            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-ash">Recyclability</p>
                <p className="mt-1 text-lg font-semibold text-offwhite">
                  {activePreset.recyclability}%
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-ash">CO2 Impact</p>
                <p className="mt-1 text-lg font-semibold text-offwhite">
                  {activePreset.co2Impact}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-surface-border bg-surface p-6">
            <div className="mb-3 flex items-center gap-2 text-amber">
              <Award size={18} />
              <span className="text-sm font-semibold">CircPoints</span>
            </div>
            <p className="text-4xl font-bold text-amber">{activePreset.points}</p>
            <p className="mt-3 text-sm leading-6 text-ash">
              You earn more points for harder-to-sort waste streams and for using certified recovery centers.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <div className="mb-4 flex items-center gap-2 text-teal">
            <Recycle size={18} />
            <span className="text-sm font-semibold">AI Disposal Guidance</span>
          </div>
          <p className="text-sm leading-7 text-ash-light">{activePreset.instructions}</p>

          <div className="mt-5 rounded-2xl border border-surface-border bg-surface-raised p-4">
            <div className="flex items-center gap-2 text-teal">
              <MapPin size={16} />
              <span className="text-sm font-semibold">{activePreset.dropoff}</span>
            </div>
            <p className="mt-2 text-sm text-ash">
              Recommended drop-off based on material type, current collector capacity, and route distance.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-surface-border bg-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ash">
                Caraga Drop-Off Network
              </p>
              <p className="mt-1 text-sm text-ash-light">
                Eight simulated markers across Agusan and Surigao recovery points
              </p>
            </div>
          </div>
          <CaragaMap markers={mapMarkers} />
        </div>
      </div>
    </div>
  );
}
