"use client";

import dynamic from "next/dynamic";
import DemoLoadingState from "@/components/demo/DemoLoadingState";

const MarketplaceDemo = dynamic(
  () => import("@/components/demo/MarketplaceDemo"),
  {
    ssr: false,
    loading: () => (
      <DemoLoadingState module={2} label="Marketplace matching panel" />
    ),
  }
);

export default function MarketplaceDemoLazy() {
  return <MarketplaceDemo />;
}
