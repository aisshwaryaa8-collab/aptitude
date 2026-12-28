import type { Metadata } from "next";
import { ProgressView } from "@/components/progress-view";
import { catalogue } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Progress" };

export default function ProgressPage() {
  return (
    <>
      <div className="mesh on-mesh px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
        <h1 className="mx-auto max-w-6xl text-4xl font-semibold sm:text-5xl">Progress</h1>
      </div>
      <div className="px-4 pb-20 sm:px-6">
        <div className="mx-auto -mt-14 max-w-6xl">
          <ProgressView topics={catalogue} />
        </div>
      </div>
    </>
  );
}
