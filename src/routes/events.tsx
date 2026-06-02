import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Baby Steps" },
      { name: "description", content: "Events at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Events" />
    </PageLayout>
  ),
});
