import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mesh on-mesh min-h-dvh px-4 pt-32 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="mt-3 text-lg">If you were looking for a topic, it may be coming later.</p>
        <ButtonLink variant="onMesh" className="mt-7" href="/topics">See all topics</ButtonLink>
      </div>
    </div>
  );
}
