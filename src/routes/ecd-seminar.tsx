import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/ecd-seminar")({
  head: () => ({
    meta: [
      { title: "ECD Seminar — Baby Steps" },
      { name: "description", content: "ECD Seminar at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="ECD Seminar" />
    </PageLayout>
  ),
});
