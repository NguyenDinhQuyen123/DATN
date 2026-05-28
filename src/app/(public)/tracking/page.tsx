"use client";

import TrackingHomePage from "@/src/features/tracking/page/TrackingHomePage";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default function TrackingPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TrackingHomePage />
    </Suspense>
  );
}