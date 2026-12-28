import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeFrame, PracticeSkeleton } from "@/components/practice-frame";
import { RetryPractice } from "@/components/retry-practice";
import { catalogue } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Retry list" };

export default function RetryPage() {
  return (
    <PracticeFrame back={{ href: "/progress", label: "Progress" }}>
      <Suspense fallback={<PracticeSkeleton />}>
        <RetryPractice topics={catalogue} />
      </Suspense>
    </PracticeFrame>
  );
}
