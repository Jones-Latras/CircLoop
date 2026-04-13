import type { Metadata } from "next";
import DemoPageFrame from "@/components/demo/DemoPageFrame";
import ScannerDemoLazy from "@/components/demo/lazy/ScannerDemoLazy";

export const metadata: Metadata = {
  title: "CircLoop Scanner Demo",
  description:
    "Interactive waste scanner demo showing material recognition, disposal guidance, drop-off routing, and CircPoints.",
  openGraph: {
    title: "CircLoop Scanner Demo",
    description:
      "See how CircLoop identifies waste streams and routes them to the right recovery point.",
  },
};

export default function ScannerPage() {
  return (
    <DemoPageFrame
      module={1}
      eyebrow="Module 1 Demo"
      title="Scan waste, classify it fast, and route it to the right recovery point."
      description="This full-page demo simulates the CircLoop waste scanner experience: pick a waste stream, run the AI scan, inspect recyclability and carbon impact, and view the nearest recovery options across Caraga."
    >
      <ScannerDemoLazy />
    </DemoPageFrame>
  );
}
