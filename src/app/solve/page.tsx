import type { Metadata } from "next";
import { SolveForm } from "@/components/solve-form";

export const metadata: Metadata = {
  title: "Solve my question",
  description: "Paste an aptitude question and get the answer, the steps and a shortcut, checked by a second AI model.",
};

export default function SolvePage() {
  return (
    <>
      <div className="mesh on-mesh px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold sm:text-5xl">Solve my question</h1>
      </div>
      <div className="px-4 pb-20 sm:px-6">
        <SolveForm />
      </div>
    </>
  );
}
