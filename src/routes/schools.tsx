import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/schools")({
  head: () => ({
    meta: [
      { title: "Schools — Baby Steps" },
      { name: "description", content: "Schools at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Schools" />
    </PageLayout>
  ),
});
