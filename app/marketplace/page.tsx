import type { Metadata } from "next";
import DemoPageFrame from "@/components/demo/DemoPageFrame";
import MarketplaceDemoLazy from "@/components/demo/lazy/MarketplaceDemoLazy";

export const metadata: Metadata = {
  title: "CircLoop Marketplace Demo",
  description:
    "Interactive resource marketplace demo with filters, live-style listings, posting flow, and AI buyer matching.",
  openGraph: {
    title: "CircLoop Marketplace Demo",
    description:
      "Explore how CircLoop matches recyclables supply with buyers across Caraga.",
  },
};

export default function MarketplacePage() {
  return (
    <DemoPageFrame
      module={2}
      eyebrow="Module 2 Demo"
      title="Turn scattered recyclable supply into a searchable, matchable circular marketplace."
      description="This demo expands the marketplace flow with filters, richer listings, pricing signals, and an AI recommendation panel that suggests the best buyer path for each material stream."
    >
      <MarketplaceDemoLazy />
    </DemoPageFrame>
  );
}
