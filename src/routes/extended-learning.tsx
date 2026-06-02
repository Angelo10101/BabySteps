import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/extended-learning")({
  head: () => ({
    meta: [
      { title: "Extended Learning — Baby Steps" },
      { name: "description", content: "Extended Learning at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Extended Learning" />
    </PageLayout>
  ),
});
