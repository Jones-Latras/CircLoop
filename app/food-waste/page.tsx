import type { Metadata } from "next";
import DemoPageFrame from "@/components/demo/DemoPageFrame";
import FoodWasteDemoLazy from "@/components/demo/lazy/FoodWasteDemoLazy";

export const metadata: Metadata = {
  title: "CircLoop Food Waste Demo",
  description:
    "Interactive food waste logging and forecast demo with charts and nearby organics partners.",
  openGraph: {
    title: "CircLoop Food Waste Demo",
    description:
      "Track daily organics, forecast next-week waste, and route surplus to compost, feed, and biogas partners.",
  },
};

export default function FoodWastePage() {
  return (
    <DemoPageFrame
      module={3}
      eyebrow="Module 3 Demo"
      title="Track daily food waste, forecast spikes, and redirect organics before they hit landfill."
      description="This demo shows the operating workflow for households, kitchens, and food businesses: log waste volumes, review the running weekly chart, inspect next-week forecasts, and map nearby organics partners."
    >
      <FoodWasteDemoLazy />
    </DemoPageFrame>
  );
}
