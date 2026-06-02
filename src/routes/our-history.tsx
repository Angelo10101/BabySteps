import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/our-history")({
  head: () => ({
    meta: [
      { title: "Our History — Baby Steps" },
      { name: "description", content: "Our History at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Our History" />
    </PageLayout>
  ),
});
