import { useState } from "react";
import { MapPin } from "lucide-react";

const branches = [
  {
    name: "Baby Steps — Main Campus",
    address: "12 Sunshine Road, Sandton, Johannesburg",
    embed: "https://www.google.com/maps?q=Sandton,Johannesburg&output=embed",
  },
  {
    name: "Baby Steps — Northern Branch",
    address: "45 Acacia Avenue, Pretoria",
    embed: "https://www.google.com/maps?q=Pretoria&output=embed",
  },
  {
    name: "Baby Steps — Coastal Campus",
    address: "8 Seaview Drive, Cape Town",
    embed: "https://www.google.com/maps?q=Cape+Town&output=embed",
  },
];

export function Branches() {
  const [active, setActive] = useState(0);
  const b = branches[active];

  return (
    <section className="py-16 bg-gradient-to-br from-brand-cyan/10 to-brand-pink/10">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-center text-4xl md:text-5xl font-bold text-primary mb-3">
          Find a Branch Near You
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          Choose a campus to see its location.
        </p>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="space-y-3">
            {branches.map((br, i) => (
              <button
                key={br.name}
                onClick={() => setActive(i)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  i === active
                    ? "bg-primary text-primary-foreground border-primary shadow-lg"
                    : "bg-card border-border hover:border-primary"
                }`}
              >
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-bold">{br.name}</div>
                    <div className={`text-sm ${i === active ? "opacity-90" : "text-muted-foreground"}`}>
                      {br.address}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-border shadow-xl bg-card">
            <iframe
              key={b.embed}
              src={b.embed}
              title={b.name}
              className="w-full h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
