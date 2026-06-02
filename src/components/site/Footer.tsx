import { Link } from "@tanstack/react-router";

const links = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about-us" },
  { label: "Our History", to: "/our-history" },
  { label: "Charity", to: "/charity" },
  { label: "Events", to: "/events" },
  { label: "Marketing", to: "/marketing" },
  { label: "Tutoring", to: "/tutoring" },
  { label: "Venue Hire", to: "/venue-hire" },
  { label: "Schools", to: "/schools" },
  { label: "Extended Learning", to: "/extended-learning" },
  { label: "ECD Seminar", to: "/ecd-seminar" },
  { label: "Contact Us", to: "/contact-us" },
  { label: "Brain Box", to: "/brain-box" },
  { label: "Privacy Policy", to: "/privacy-policy" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-10 w-10 rounded-full bg-background flex items-center justify-center">
              <span className="text-2xl">👣</span>
            </div>
            <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              Baby Steps
            </div>
          </div>
          <p className="text-sm opacity-90 max-w-xs">
            Laying a solid foundation for your child's future through play, care and exceptional early learning.
          </p>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4 text-sm">
            {links.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="hover:underline opacity-90 hover:opacity-100">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs opacity-80 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} Baby Steps Early Learning Centre. All rights reserved.</span>
          <span>Made with care for little ones.</span>
        </div>
      </div>
    </footer>
  );
}
