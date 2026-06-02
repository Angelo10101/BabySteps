import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, Placeholder } from "@/components/site/PageLayout";

export const Route = createFileRoute("/expo-2026")({
  head: () => ({
    meta: [
      { title: "Expo 2026 — Baby Steps" },
      { name: "description", content: "Expo 2026 at Baby Steps Early Learning Centre." },
    ],
  }),
  component: () => (
    <PageLayout>
      <Placeholder title="Expo 2026" />
    </PageLayout>
  ),
});
