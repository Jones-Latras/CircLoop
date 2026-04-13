"use client";

import dynamic from "next/dynamic";
import DemoLoadingState from "@/components/demo/DemoLoadingState";

const ScannerDemo = dynamic(() => import("@/components/demo/ScannerDemo"), {
  ssr: false,
  loading: () => <DemoLoadingState module={1} label="Scanner demo systems" />,
});

export default function ScannerDemoLazy() {
  return <ScannerDemo />;
}
