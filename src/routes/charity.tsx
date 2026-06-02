import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/charity")({
  head: () => ({
    meta: [
      { title: "Charity — Baby Steps" },
      { name: "description", content: "Charity at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Charity" />
    </PageLayout>
  ),
});
