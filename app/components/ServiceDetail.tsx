import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone } from "lucide-react";
import Contact from "./Contact";
import FaqSection from "./FaqSection";
import JsonLd from "./JsonLd";
import { SERVICE_CITIES, SITE, siteUrl } from "@/lib/site";
import { childrenOf, getService, type ServicePage } from "@/lib/services";

// "Label: detail" bullets render the label in bold so the list can be skimmed.
function Bullet({ text }: { text: string }) {
  const i = text.indexOf(": ");
  if (i < 1 || i > 40) return <span>{text}</span>;
  return (
    <span>
      <strong className="font-bold text-white">{text.slice(0, i)}:</strong> {text.slice(i + 2)}
    </span>
  );
}

// Long-form service page: hero, sections, what's included, FAQ, related, quote form.
export default function ServiceDetail({ page }: { page: ServicePage }) {
  const parent = page.parent ? getService(page.parent) : undefined;
  const spokes = childrenOf(page.slug);
  const related = page.related.map(getService).filter((s): s is ServicePage => Boolean(s));
  const url = `${siteUrl}/${page.slug}`;

  const crumbs = [{ name: "Home", path: "/" }, ...(parent ? [{ name: parent.name, path: `/${parent.slug}` }] : []), { name: page.name, path: `/${page.slug}` }];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: page.serviceType,
    description: page.description,
    url,
    provider: { "@type": "HVACBusiness", "@id": `${siteUrl}/#business`, name: SITE.name, telephone: "+1-403-970-6988" },
    areaServed: SERVICE_CITIES.map((name) => ({ "@type": "City", name })),
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${siteUrl}${c.path === "/" ? "" : c.path}` })),
  };

  const warm = page.tone === "warm";

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-dark">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className={`absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full blur-[120px] ${warm ? "bg-flame/25" : "bg-ice/15"}`} />
          <div className={`absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full blur-[120px] ${warm ? "bg-ice/10" : "bg-ice/25"}`} />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 md:pb-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/60">
            <ol className="flex flex-wrap items-center gap-1">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="h-4 w-4" aria-hidden />}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path} className="hover:text-ice">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ice">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl">{page.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-white/80 md:text-xl">{page.lede}</p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href={SITE.tel} className="btn-flame px-8 py-4 text-lg">
                  <Phone className="h-5 w-5" aria-hidden /> Call {SITE.phone}
                </a>
                <a href="#contact" className="btn-ice px-8 py-4 text-lg">
                  Get a Free Quote
                </a>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" /> Open 24 hours, 7 days a week
              </p>
            </div>
            <div className="lg:col-span-2">
              <Image
                src={page.image.src}
                alt={page.image.alt}
                width={page.image.width ?? 1000}
                height={page.image.height ?? 750}
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={`w-full rounded-3xl border border-white/10 object-cover shadow-2xl shadow-black/40 ${
                  (page.image.height ?? 750) > (page.image.width ?? 1000) ? "mx-auto aspect-[4/5] max-w-md" : "aspect-[4/3]"
                }`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <div className="space-y-4 text-lg leading-relaxed text-white/85">
              {page.intro.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>

            {page.seeAlso && page.seeAlso.length > 0 && (
              <p className="mt-4 text-white/80">
                See also:{" "}
                {page.seeAlso.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && " · "}
                    <Link href={l.href} className="font-semibold text-ice underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  </span>
                ))}
              </p>
            )}

            {/* At a glance */}
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Open 24/7", "Talk directly to Quinn", "Homes & businesses", "Calgary & area"].map((chip) => (
                <li key={chip} className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden /> {chip}
                </li>
              ))}
            </ul>

            {spokes.length > 0 && (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {spokes.map((s) => (
                  <Link key={s.slug} href={`/${s.slug}`} className="card card-hover flex items-center justify-between gap-3 border-flame/40 p-5">
                    <span>
                      <span className="block text-lg font-extrabold">{s.name}</span>
                      <span className="text-sm text-white/70">{s.lede}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-flame" aria-hidden />
                  </Link>
                ))}
              </div>
            )}

            {/* Point-form sections: short heading, optional one-liner, bullets */}
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {page.sections.map((s) => (
                <section key={s.heading} className={`card p-6 ${(s.bullets?.length ?? 0) > 5 ? "md:col-span-2" : ""}`}>
                  <h2 className="text-xl font-extrabold md:text-2xl">{s.heading}</h2>
                  {s.body.map((p) => (
                    <p key={p.slice(0, 32)} className="mt-2 text-white/75">
                      {p}
                    </p>
                  ))}
                  {s.bullets && (
                    <ul className={`mt-4 grid gap-2.5 ${(s.bullets.length ?? 0) > 5 ? "sm:grid-cols-2 sm:gap-x-6" : ""}`}>
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-white/85">
                          <CheckCircle2 className={`mt-1 h-5 w-5 shrink-0 ${warm ? "text-flame" : "text-ice"}`} aria-hidden />
                          <Bullet text={b} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {page.photos && page.photos.length > 0 && (
              <section className="mt-12">
                <h2 className="text-2xl font-extrabold md:text-3xl">Recent work</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {page.photos.map((ph) => (
                    <figure key={ph.src} className={`card overflow-hidden ${ph.width > ph.height ? "sm:col-span-2" : ""}`}>
                      <Image
                        src={ph.src}
                        alt={ph.alt}
                        width={ph.width}
                        height={ph.height}
                        loading="lazy"
                        sizes={ph.width > ph.height ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                        className={`w-full object-cover ${ph.width > ph.height ? "aspect-[3/2]" : "aspect-[3/4]"}`}
                      />
                      <figcaption className="p-3 text-sm text-white/75">{ph.alt}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {page.steps && (
              <section className="mt-12">
                <h2 className="text-2xl font-extrabold md:text-3xl">How the job runs</h2>
                <ol className="mt-5 grid gap-3">
                  {page.steps.map((step, i) => (
                    <li key={step} className="card flex items-start gap-4 p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-flame font-black text-white">{i + 1}</span>
                      <span className="pt-1.5 text-white/85">
                        <Bullet text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {page.notes && (
              <section className="mt-10 rounded-2xl border-2 border-flame/50 bg-flame/10 p-6">
                <h2 className="flex items-center gap-2 text-xl font-extrabold">
                  <AlertTriangle className="h-6 w-6 text-flame" aria-hidden /> {page.notes.heading}
                </h2>
                <ul className="mt-3 space-y-2">
                  {page.notes.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-white/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" aria-hidden />
                      <Bullet text={b} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="mt-10 flex items-start gap-2 text-white/80">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-flame" aria-hidden />
              <span>
                Serving all of Calgary and nearby towns.{" "}
                <Link href="/service-areas" className="font-bold text-ice underline-offset-4 hover:underline">
                  See our service areas
                </Link>{" "}
                or{" "}
                <a href={SITE.tel} className="font-bold text-flame underline-offset-4 hover:underline">
                  call {SITE.phone}
                </a>
                .
              </span>
            </p>

            <FaqSection faqs={page.faqs} />

            {parent && (
              <p className="mt-12">
                <Link href={`/${parent.slug}`} className="inline-flex items-center gap-2 font-bold text-ice hover:text-white">
                  <ArrowRight className="h-4 w-4 rotate-180" aria-hidden /> All {parent.name.toLowerCase()} services: {parent.h1}
                </Link>
              </p>
            )}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="card p-6">
              <h2 className="text-xl font-extrabold">What&apos;s included</h2>
              <ul className="mt-4 space-y-2.5">
                {page.included.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-white/85">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
            <a href={SITE.tel} className="card card-hover block border-flame/50 bg-flame/10 p-6 text-center">
              <span className="block text-sm font-bold uppercase tracking-widest text-flame-light">Talk directly to Quinn</span>
              <span className="mt-2 block text-3xl font-black">{SITE.phone}</span>
              <span className="mt-1 block text-white/70">Open 24 hours, 7 days a week</span>
            </a>
            {related.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-extrabold">Related services</h2>
                <ul className="mt-4 space-y-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.slug}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 font-semibold text-white/85 hover:bg-white/5 hover:text-ice">
                        {r.h1}
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>

      <Contact />
    </>
  );
}
