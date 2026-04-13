"use client";

import dynamic from "next/dynamic";
import DemoLoadingState from "@/components/demo/DemoLoadingState";

const FoodWasteDemo = dynamic(() => import("@/components/demo/FoodWasteDemo"), {
  ssr: false,
  loading: () => (
    <DemoLoadingState module={3} label="Food waste forecasting workspace" />
  ),
});

export default function FoodWasteDemoLazy() {
  return <FoodWasteDemo />;
}
