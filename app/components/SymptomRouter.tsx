import Link from "next/link";
import { ArrowRight, Flame, Snowflake } from "lucide-react";
import Reveal from "./Reveal";

// "What's wrong?" block: each symptom links to the page that covers it.
const GROUPS = [
  {
    title: "At home",
    icon: Flame,
    tone: "text-flame",
    items: [
      { label: "No heat or furnace blowing cold air", href: "/heating/furnace-repair" },
      { label: "Furnace shutting off in a cold snap", href: "/heating/24-hour-furnace-repair" },
      { label: "AC running but not cooling", href: "/air-conditioning/ac-repair" },
      { label: "Hot water tank leaking", href: "/water-heaters/hot-water-tank-replacement" },
      { label: "Condensation on the windows", href: "/ventilation/hrv" },
    ],
  },
  {
    title: "At your business",
    icon: Snowflake,
    tone: "text-ice",
    items: [
      { label: "Walk-in cooler not holding temperature", href: "/refrigeration/walk-in-coolers-freezers" },
      { label: "Ice building up in the freezer", href: "/refrigeration/walk-in-coolers-freezers" },
      { label: "Cooler running constantly", href: "/refrigeration/walk-in-coolers-freezers" },
      { label: "Water on the floor under the unit", href: "/refrigeration/walk-in-coolers-freezers" },
      { label: "Display case warming up", href: "/refrigeration" },
      { label: "Reach-in freezer not freezing", href: "/refrigeration/reach-in-freezer-repair" },
      { label: "Ice machine not making ice", href: "/refrigeration/ice-machines" },
      { label: "Rooftop unit not heating or cooling", href: "/rooftop-units" },
    ],
  },
];

export default function SymptomRouter() {
  return (
    <section className="section pt-0">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">What&apos;s wrong?</p>
        <h2 className="section-title">Pick Your Problem</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {GROUPS.map((g, i) => {
            const Icon = g.icon;
            return (
              <Reveal key={g.title} delay={i * 100}>
                <div className="card h-full p-6">
                  <h3 className="flex items-center gap-2 text-xl font-extrabold">
                    <Icon className={`h-6 w-6 ${g.tone}`} aria-hidden /> {g.title}
                  </h3>
                  <ul className="mt-4 divide-y divide-white/10">
                    {g.items.map((it) => (
                      <li key={it.label}>
                        <Link href={it.href} className="group flex items-center justify-between gap-3 py-3 font-semibold text-white/85 hover:text-ice">
                          {it.label}
                          <ArrowRight className="h-4 w-4 shrink-0 text-flame transition group-hover:translate-x-1" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
