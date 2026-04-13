"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Filter, Send, Sparkles } from "lucide-react";
import TypewriterText from "@/components/ui/TypewriterText";

const listings = [
  { id: 1, material: "Scrap Metal", location: "Butuan City", price: 22, volume: "2.4 tons", trend: [10, 18, 14, 22, 20, 24, 22] },
  { id: 2, material: "PET Bottles", location: "Nasipit", price: 12, volume: "880 kg", trend: [8, 9, 10, 12, 11, 13, 12] },
  { id: 3, material: "Cardboard", location: "Surigao City", price: 7, volume: "1.6 tons", trend: [4, 5, 5, 6, 6, 7, 7] },
  { id: 4, material: "Glass Jars", location: "Bayugan", price: 6, volume: "420 kg", trend: [3, 4, 4, 5, 5, 6, 6] },
  { id: 5, material: "HDPE Plastic", location: "Cabadbaran", price: 15, volume: "650 kg", trend: [9, 11, 10, 12, 13, 14, 15] },
  { id: 6, material: "Aluminum Cans", location: "Tandag", price: 37, volume: "320 kg", trend: [25, 28, 31, 33, 35, 37, 37] },
  { id: 7, material: "Organic Pulp", location: "Buenavista", price: 4, volume: "1.1 tons", trend: [2, 2, 3, 3, 4, 4, 4] },
  { id: 8, material: "Mixed Paper", location: "Bislig", price: 5, volume: "970 kg", trend: [3, 3, 4, 4, 4, 5, 5] },
];

const filters = ["All", "Plastic", "Metal", "Paper", "Organic"];

function Sparkline({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 100 - ((value - min) / Math.max(max - min, 1)) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 100" className="h-12 w-24">
      <polyline
        fill="none"
        stroke="#00E5A0"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points}
      />
    </svg>
  );
}

export default function MarketplaceDemo() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const filteredListings = useMemo(() => {
    if (activeFilter === "All") {
      return listings;
    }
    return listings.filter((listing) =>
      listing.material.toLowerCase().includes(activeFilter.toLowerCase())
    );
  }, [activeFilter]);

  const selectedListing =
    filteredListings.find((listing) => listing.id === selectedId) ?? filteredListings[0];

  const aiMessage = selectedListing
    ? `Best buyer match for ${selectedListing.material}:

Circular Materials Co. in Surigao City can take the full ${selectedListing.volume} lot and is currently paying above local median.

Suggested route:
- Pickup window: tomorrow, 10:00 to 14:00
- Estimated haul cost: PHP 1,200
- Margin improvement vs nearest alternative: +11%

Recommendation: accept the Surigao buyer and bundle the lot with one additional seller in Agusan del Norte for a higher transport yield.`
    : "";

  return (
    <div className="grid gap-8 xl:grid-cols-[260px_minmax(0,1fr)_360px]">
      <aside className="space-y-6 rounded-3xl border border-surface-border bg-surface p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ash">
            Listing Filters
          </p>
          <h2 className="mt-2 text-2xl font-bold">Marketplace Controls</h2>
        </div>

        <div className="space-y-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition-all ${
                activeFilter === filter
                  ? "border-blue bg-blue/10 text-blue"
                  : "border-surface-border bg-surface-raised text-ash hover:border-blue/30 hover:text-offwhite"
              }`}
            >
              {filter}
              <Filter size={14} />
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface-raised p-4">
          <p className="text-sm font-semibold text-offwhite">Post a Listing</p>
          <p className="mt-2 text-sm leading-6 text-ash">
            Simulated submit flow for barangays, junk shops, and SMEs contributing material supply.
          </p>
          <button
            onClick={() => setSubmitted(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue px-4 py-2 text-sm font-semibold text-white"
          >
            <Send size={14} />
            Simulate Submit
          </button>
          {submitted && (
            <p className="mt-3 text-xs text-blue">
              Listing staged. AI matching will incorporate it into the next recommendation cycle.
            </p>
          )}
        </div>
      </aside>

      <section className="grid min-w-0 gap-4 md:grid-cols-2">
        {filteredListings.map((listing) => (
          <button
            key={listing.id}
            onClick={() => setSelectedId(listing.id)}
            className={`rounded-3xl border p-5 text-left transition-all ${
              selectedListing?.id === listing.id
                ? "border-blue bg-blue/10"
                : "border-surface-border bg-surface hover:border-blue/30"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ash">
                  {listing.location}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{listing.material}</h3>
              </div>
              <ArrowUpRight className="text-blue" size={18} />
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-ash">Current ask</p>
                <p className="text-2xl font-bold text-blue">PHP {listing.price}/kg</p>
                <p className="mt-2 text-sm text-ash">Volume: {listing.volume}</p>
              </div>
              <Sparkline values={listing.trend} />
            </div>
          </button>
        ))}
      </section>

      <aside className="rounded-3xl border border-surface-border bg-surface p-6 xl:sticky xl:top-6">
        <div className="mb-4 flex items-center gap-2 text-blue">
          <Sparkles size={18} />
          <span className="text-sm font-semibold">AI Matching Panel</span>
        </div>
        {selectedListing ? (
          <>
            <p className="text-lg font-semibold text-offwhite">
              Selected: {selectedListing.material}
            </p>
            <p className="mt-2 text-sm text-ash">
              {selectedListing.location} | {selectedListing.volume}
            </p>
            <div className="mt-6 whitespace-pre-line text-sm leading-7 text-ash-light">
              <TypewriterText text={aiMessage} speed={10} />
            </div>
          </>
        ) : (
          <p className="text-sm text-ash">Choose a listing to generate a buyer match.</p>
        )}
      </aside>
    </div>
  );
}
