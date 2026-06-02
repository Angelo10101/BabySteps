import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-nursery.jpg";
import { PageLayout } from "@/components/site/PageLayout";
import { NewsFeeds } from "@/components/site/NewsFeeds";
import { Branches } from "@/components/site/Branches";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Baby Steps Early Learning Centre — Laying a Solid Foundation" },
      {
        name: "description",
        content:
          "A nurturing early learning centre where every child can thrive. Discover our journey, news, branches and programmes.",
      },
      { property: "og:title", content: "Baby Steps Early Learning Centre" },
      { property: "og:description", content: "A nurturing early learning centre where every child can thrive." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Children learning at Baby Steps"
            width={1600}
            height={900}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/40 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-28 md:py-40">
          <div className="max-w-2xl text-primary-foreground">
            <span className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-wider mb-4">
              Early Learning Centre
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              The most important decision you'll ever make.
            </h1>
            <p className="mt-4 text-lg opacity-95">
              At Baby Steps we create a nurturing, joyful environment where every little one
              can play, grow and take their very first steps with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            <span className="text-secondary">Baby Steps:</span> Our Journey
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-foreground">
            &lt;text about journey here&gt;
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            &lt;text about journey here&gt; — replace this with the story of how Baby Steps
            began, the milestones along the way, and the values that have shaped the centre
            into what it is today.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            &lt;text about journey here&gt;
          </p>
        </div>
      </section>

      <NewsFeeds />
      <Branches />
    </PageLayout>
  );
}
