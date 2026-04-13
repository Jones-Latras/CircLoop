import type { Metadata } from "next";
import DemoPageFrame from "@/components/demo/DemoPageFrame";
import SupplyDemo from "@/components/demo/SupplyDemo";

export const metadata: Metadata = {
  title: "CircLoop Supply Chain Demo",
  description:
    "Interactive LGU-facing supply chain dashboard demo with province stats, flow visualization, and AI policy reporting.",
  openGraph: {
    title: "CircLoop Supply Chain Demo",
    description:
      "See how CircLoop visualizes material flows and generates policy-oriented recommendations for LGUs.",
  },
};

export default function SupplyPage() {
  return (
    <DemoPageFrame
      module={4}
      eyebrow="Module 4 Demo"
      title="Give LGUs a live picture of recovery performance, flow bottlenecks, and policy opportunities."
      description="This dashboard prototype surfaces province-level recovery metrics, a simplified material-flow view, and a generated AI report aimed at municipal planning and circular-economy coordination."
    >
      <SupplyDemo />
    </DemoPageFrame>
  );
}
