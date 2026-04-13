"use client";

import dynamic from "next/dynamic";
import DemoLoadingState from "@/components/demo/DemoLoadingState";

const SupplyDemo = dynamic(() => import("@/components/demo/SupplyDemo"), {
  ssr: false,
  loading: () => (
    <DemoLoadingState module={4} label="Supply chain command center" />
  ),
});

export default function SupplyDemoLazy() {
  return <SupplyDemo />;
}
