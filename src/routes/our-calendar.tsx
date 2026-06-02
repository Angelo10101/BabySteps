import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/our-calendar")({
  head: () => ({
    meta: [
      { title: "Our Calendar — Baby Steps" },
      { name: "description", content: "Our Calendar at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Our Calendar" />
    </PageLayout>
  ),
});
