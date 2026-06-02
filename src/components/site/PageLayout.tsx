import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-gradient-to-br from-brand-cyan/30 via-background to-brand-pink/20 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary">{title}</h1>
        {subtitle && <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
}

export function Placeholder({ title }: { title: string }) {
  return (
    <>
      <PageHeader title={title} subtitle="<body text>" />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">&lt;heading&gt;</h2>
        <p className="text-muted-foreground leading-relaxed">
          &lt;body text&gt; — Replace this placeholder with real content describing {title.toLowerCase()}.
          This is a boilerplate page ready to be filled with information, photos and any other
          relevant content for your families.
        </p>
      </section>
    </>
  );
}
