import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/charity/event-1")({
  head: () => ({
    meta: [
      { title: "Charity Event 1 — Baby Steps" },
      { name: "description", content: "Charity Event 1 at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Charity Event 1" />
    </PageLayout>
  ),
});
