import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/venue-hire")({
  head: () => ({
    meta: [
      { title: "Venue Hire — Baby Steps" },
      { name: "description", content: "Venue Hire at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Venue Hire" />
    </PageLayout>
  ),
});
