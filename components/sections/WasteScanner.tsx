"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Camera, CheckCircle, MapPin } from "lucide-react";
import ModuleTag from "@/components/ui/ModuleTag";
import ModuleSectionAura from "@/components/ui/ModuleSectionAura";

const wasteItems = [
  {
    id: 1,
    symbol: "PET",
    name: "Plastic Bottle",
    result: {
      type: "PET Plastic (Type 1)",
      instructions: "Rinse, remove cap, flatten, and bring to the nearest MRF.",
      dropoff: "Butuan City MRF - 2.3 km away",
      points: 15,
    },
  },
  {
    id: 2,
    symbol: "BAT",
    name: "Used Battery",
    result: {
      type: "Lithium-Ion Battery (E-Waste)",
      instructions:
        "Do not throw this in regular trash. Bring it to a certified e-waste collector.",
      dropoff: "GreenTech E-Waste Center - 4.1 km away",
      points: 25,
    },
  },
  {
    id: 3,
    symbol: "ORG",
    name: "Banana Peel",
    result: {
      type: "Organic Waste",
      instructions: "Compost at home or bring it to a community composting site.",
      dropoff: "Barangay Composting Facility - 1.8 km away",
      points: 10,
    },
  },
  {
    id: 4,
    symbol: "EW",
    name: "Old Phone",
    result: {
      type: "Consumer Electronics",
      instructions:
        "Remove personal data, take out removable cards, and drop it at a certified recycler.",
      dropoff: "SM City Butuan E-Waste Drop - 3.5 km away",
      points: 50,
    },
  },
];

export default function WasteScanner() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);

  const activeItem = wasteItems.find((item) => item.id === selectedItem);

  const handleScan = (id: number) => {
    setSelectedItem(id);
    setScanning(true);
    setScanned(false);

    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 1800);
  };

  return (
    <section
      id="modules"
      aria-labelledby="waste-scanner-title"
      className="relative overflow-hidden py-section-sm md:py-section"
    >
      <ModuleSectionAura tone="teal" side="left" />
      <div className="section-divider mb-20" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <ModuleTag module={1} className="mb-4" />
            <h2
              id="waste-scanner-title"
              className="mb-6 mt-3 text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              Smart Waste
              <br />
              <span className="text-teal">Scanner</span>
            </h2>
            <p className="mb-8 leading-relaxed text-ash">
              Point your camera at any waste item. The demo identifies the
              material, suggests the right disposal flow, and shows a nearby
              drop-off point in Caraga in seconds.
            </p>

            <div className="space-y-4">
              {[
                "AI image recognition identifies waste materials instantly.",
                "Nearby drop-off routing gives people a next action, not just a label.",
                "CircPoints reward consistent and proper disposal behavior.",
              ].map((text) => (
                <div key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-teal/20 bg-teal/10">
                    <Camera size={16} className="text-teal" />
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
            <div className="mb-4 text-xs font-medium uppercase tracking-wider text-ash">
              Interactive Demo
            </div>

            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {wasteItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleScan(item.id)}
                  className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border transition-all duration-300 ${
                    selectedItem === item.id
                      ? "scale-105 border-teal bg-teal/10"
                      : "border-surface-border bg-surface-raised hover:border-teal/30"
                  }`}
                >
                  <span className="text-sm font-semibold text-offwhite">
                    {item.symbol}
                  </span>
                  <span className="text-[10px] text-ash">{item.name}</span>
                </button>
              ))}
            </div>

            <div className="relative min-h-[220px] overflow-hidden rounded-xl border border-surface-border bg-forest">
              {!selectedItem && (
                <div className="p-6 text-center">
                  <Camera size={32} className="mx-auto mb-3 text-ash/30" />
                  <p className="text-sm text-ash/50">
                    Select an item above to run the demo scan.
                  </p>
                </div>
              )}

              {scanning && activeItem && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mb-3 text-3xl font-semibold text-offwhite">
                      {activeItem.symbol}
                    </div>
                    <span className="text-xs font-medium text-teal">
                      Analyzing waste material...
                    </span>
                  </div>
                  <motion.div
                    className="absolute left-0 right-0 h-0.5 bg-teal/60"
                    initial={{ top: "0%" }}
                    animate={{ top: "100%" }}
                    transition={{ duration: 1.5, ease: "linear" }}
                  />
                </div>
              )}

              {scanned && activeItem && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full p-5"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <CheckCircle size={18} className="text-teal" />
                    <span className="text-sm font-semibold text-teal">
                      Scan Complete
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-ash">
                        Material
                      </span>
                      <p className="text-sm font-semibold text-offwhite">
                        {activeItem.result.type}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-ash">
                        Instructions
                      </span>
                      <p className="text-sm text-ash-light">
                        {activeItem.result.instructions}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin size={14} className="text-teal" />
                      <span className="text-ash-light">
                        {activeItem.result.dropoff}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 border-t border-surface-border pt-2">
                      <Award size={14} className="text-amber" />
                      <span className="text-sm font-medium text-amber">
                        +{activeItem.result.points} CircPoints earned
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
