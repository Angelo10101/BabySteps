import { useState } from "react";
import { news } from "@/lib/news";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function NewsFeeds() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const active = news.find((n) => n.slug === openSlug);

  return (
    <section className="py-16 bg-background">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-center text-4xl md:text-5xl font-bold text-primary mb-10">
          News Feeds
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {news.map((n) => (
            <button
              key={n.slug}
              onClick={() => setOpenSlug(n.slug)}
              className="group text-left rounded-2xl overflow-hidden bg-card shadow-md hover:shadow-xl transition-all hover:-translate-y-1 border border-border"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={n.image}
                  alt={n.title}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-secondary text-secondary-foreground p-4">
                <h3 className="font-bold leading-tight">{n.title}</h3>
                <p className="text-xs opacity-80 mt-1">{n.date}</p>
                <p className="text-sm mt-2 line-clamp-2">{n.excerpt}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!openSlug} onOpenChange={(v) => !v && setOpenSlug(null)}>
        <DialogContent className="max-w-2xl">
          {active && (
            <>
              <img
                src={active.image}
                alt={active.title}
                className="w-full aspect-video object-cover rounded-lg"
              />
              <DialogHeader>
                <DialogTitle className="text-2xl text-primary">{active.title}</DialogTitle>
                <DialogDescription className="text-xs">{active.date}</DialogDescription>
              </DialogHeader>
              <p className="text-foreground leading-relaxed">{active.body}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
