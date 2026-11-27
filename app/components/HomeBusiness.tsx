import { Building2, CheckCircle2, Home } from "lucide-react";
import Link from "next/link";
import Reveal from "./Reveal";

const PANELS = [
  {
    id: "residential",
    label: "Residential",
    icon: Home,
    title: "For Your Home",
    image: "/images/gbl-hvac-service-van-calgary.jpg",
    items: [
      { label: "Furnace installation & repair", href: "/heating" },
      { label: "24/7 no-heat calls", href: "/heating/24-hour-furnace-repair" },
      { label: "AC installation & repair", href: "/air-conditioning" },
      { label: "Seasonal tune-ups", href: "/maintenance-plans" },
      { label: "Hot water tanks", href: "/water-heaters" },
      { label: "Ventilation & air exchangers", href: "/ventilation" },
    ],
    cta: "Book Home Service",
    accent: "flame",
  },
  {
    id: "commercial",
    label: "Commercial",
    icon: Building2,
    title: "For Your Business",
    // Placeholder illustration: replace with a real project photo in /public/images/
    image: "/images/commercial.svg",
    items: [
      { label: "Rooftop units (RTUs)", href: "/rooftop-units" },
      { label: "Walk-in coolers & freezers", href: "/refrigeration/walk-in-coolers-freezers" },
      { label: "Ice machines", href: "/refrigeration/ice-machines" },
      { label: "Hood fans & make-up air units", href: "/ventilation/hood-fans-make-up-air" },
      { label: "Commercial refrigeration", href: "/refrigeration" },
      { label: "Maintenance contracts", href: "/maintenance-plans" },
    ],
    cta: "Request Commercial Quote",
    accent: "ice",
  },
] as const;

export default function HomeBusiness() {
  return (
    <section className="section bg-navy-dark">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">Residential &amp; Commercial</p>
        <h2 className="section-title">Homes and Businesses. We Do Both.</h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {PANELS.map((p, i) => {
            const Icon = p.icon;
            const isFlame = p.accent === "flame";
            return (
              <Reveal key={p.id} delay={i * 120}>
                <div
                  id={p.id}
                  className="group relative isolate flex min-h-[480px] scroll-mt-28 flex-col justify-end overflow-hidden rounded-3xl border border-white/10 p-8 transition duration-300 hover:border-ice/60 md:p-10"
                >
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-20 bg-cover bg-center transition duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${p.image})` }}
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark via-navy-dark/75 to-navy/10" />

                  <span
                    className={`mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${
                      isFlame ? "bg-flame/20 text-flame-light" : "bg-ice/20 text-ice"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden /> {p.label}
                  </span>
                  <h3 className="text-3xl font-black md:text-4xl">{p.title}</h3>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {p.items.map((it) => (
                      <li key={it.label}>
                        <Link href={it.href} className="flex items-start gap-2 text-white/85 underline-offset-4 hover:text-white hover:underline">
                          <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${isFlame ? "text-flame" : "text-ice"}`} aria-hidden />
                          {it.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <a href="#contact" className={`${isFlame ? "btn-flame" : "btn-ice"} w-full sm:w-fit`}>
                      {p.cta}
                    </a>
                    {p.id === "commercial" && (
                      <Link href="/commercial" className="font-bold text-ice underline-offset-4 hover:underline">
                        See all commercial HVAC services
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
