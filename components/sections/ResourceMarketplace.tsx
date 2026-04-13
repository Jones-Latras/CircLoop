"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import ModuleTag from "@/components/ui/ModuleTag";
import TypewriterText from "@/components/ui/TypewriterText";
import ModuleSectionAura from "@/components/ui/ModuleSectionAura";

const listings = [
  {
    id: 1,
    material: "Scrap Metal (Mixed)",
    seller: "JR Junk Shop, Butuan",
    quantity: "2.5 tons",
    price: "PHP 18/kg",
    code: "MET",
    confidence: 94,
  },
  {
    id: 2,
    material: "PET Plastic Bottles",
    seller: "Nasipit Collection Center",
    quantity: "800 kg",
    price: "PHP 12/kg",
    code: "PET",
    confidence: 89,
  },
  {
    id: 3,
    material: "Corrugated Cardboard",
    seller: "Maria's Trading, Surigao",
    quantity: "1.2 tons",
    price: "PHP 6/kg",
    code: "BOX",
    confidence: 86,
  },
];

const matchResult = `Based on supply-demand analysis across Caraga:

Best match: MinPro Metals Corp., Surigao del Norte
- Distance: 45 km from seller
- Buying price: PHP 22/kg
- Capacity: Up to 5 tons/month

Alternative: ReNew Recyclers, Agusan del Sur
- Distance: 78 km
- Buying price: PHP 19/kg
- Capacity: 3 tons/month

Recommendation: Prioritize MinPro Metals for the strongest return and available pickup logistics.`;

export default function ResourceMarketplace() {
  const [matching, setMatching] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [selectedListing, setSelectedListing] = useState<number | null>(null);

  const activeListing = listings.find((listing) => listing.id === selectedListing);

  const handleMatch = (id: number) => {
    setSelectedListing(id);
    setMatching(true);
    setShowResult(false);

    setTimeout(() => {
      setMatching(false);
      setShowResult(true);
    }, 1200);
  };

  return (
    <section
      id="resource-marketplace"
      aria-labelledby="resource-marketplace-title"
      className="relative overflow-hidden py-section-sm md:py-section"
    >
      <ModuleSectionAura tone="blue" side="right" />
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
            <ModuleTag module={2} className="mb-4" />
            <h2
              id="resource-marketplace-title"
              className="mb-6 mt-3 text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              Resource
              <br />
              <span className="text-blue">Marketplace</span>
            </h2>
            <p className="mb-8 leading-relaxed text-ash">
              A digital exchange where households, junk shops, and manufacturers
              post recyclable materials. The AI matching layer pairs supply and
              demand by material, volume, and location.
            </p>

            <div className="space-y-4">
              {[
                "AI matching pairs supply to demand by material, volume, and route distance.",
                "Smart pricing helps sellers benchmark against active buyer demand.",
                "Every transaction contributes to a shared recyclables dataset for Caraga.",
              ].map((text) => (
                <div key={text} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-blue/20 bg-blue/10">
                    <Sparkles size={16} className="text-blue" />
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
              AI Matching Demo
            </div>

            <div className="mb-6 space-y-3">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className={`flex flex-col items-start gap-3 rounded-xl border p-4 transition-all duration-300 sm:flex-row sm:items-center sm:gap-4 ${
                    selectedListing === listing.id
                      ? "border-blue/40 bg-blue/5"
                      : "border-surface-border bg-surface-raised hover:border-blue/20"
                  }`}
                >
                  <span className="text-sm font-semibold text-blue">
                    {listing.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-offwhite">
                      {listing.material}
                    </p>
                    <p className="text-xs text-ash">
                      {listing.seller} | {listing.quantity}
                    </p>
                  </div>
                  <div className="w-full flex-shrink-0 text-left sm:w-auto sm:text-right">
                    <p className="text-sm font-semibold text-blue">
                      {listing.price}
                    </p>
                    <button
                      onClick={() => handleMatch(listing.id)}
                      className="mt-1 flex items-center gap-1 text-[10px] text-ash transition-colors hover:text-blue"
                    >
                      Find Match <ArrowRight size={10} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {matching && (
              <div className="flex min-h-[120px] items-center justify-center rounded-xl border border-blue/20 bg-forest p-5">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="animate-pulse text-blue" />
                  <span className="text-sm text-blue">
                    AI is finding the best buyer...
                  </span>
                </div>
              </div>
            )}

            {showResult && activeListing && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-blue/20 bg-forest p-5"
              >
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles size={14} className="text-blue" />
                  <span className="text-xs font-semibold text-blue">
                    AI Match Result
                  </span>
                </div>
                <div className="whitespace-pre-line text-sm leading-relaxed text-ash-light">
                  <TypewriterText text={matchResult} speed={8} />
                </div>
                <div className="mt-4 border-t border-surface-border pt-4">
                  <div className="mb-2 flex items-center justify-between text-xs text-ash">
                    <span>Match confidence</span>
                    <span className="text-blue">{activeListing.confidence}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-border">
                    <div
                      className="h-full rounded-full bg-blue"
                      style={{ width: `${activeListing.confidence}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
