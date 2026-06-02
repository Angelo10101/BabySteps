import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/tutoring")({
  head: () => ({
    meta: [
      { title: "Tutoring — Baby Steps" },
      { name: "description", content: "Tutoring at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Tutoring" />
    </PageLayout>
  ),
});
