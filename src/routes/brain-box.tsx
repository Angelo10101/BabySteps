import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/brain-box")({
  head: () => ({
    meta: [
      { title: "Brain Box — Baby Steps" },
      { name: "description", content: "Brain Box at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Brain Box" />
    </PageLayout>
  ),
});
