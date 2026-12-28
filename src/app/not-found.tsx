import { NoticePage } from "@/components/notice-page";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <NoticePage title="Page not found" text="The address may be mistyped. All topics are on the Topics page.">
      <ButtonLink variant="onMesh" className="mt-7" href="/topics">See all topics</ButtonLink>
    </NoticePage>
  );
}
