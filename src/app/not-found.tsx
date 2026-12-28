import { NoticePage } from "@/components/notice-page";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <NoticePage title="Page not found" text="If you were looking for a topic, it may be coming later.">
      <ButtonLink variant="onMesh" className="mt-7" href="/topics">See all topics</ButtonLink>
    </NoticePage>
  );
}
