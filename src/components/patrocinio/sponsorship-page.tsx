import Image from "next/image";
import { Container } from "@/components/ui/container";
import { YouTubePlayer } from "@/components/media/youtube-player";
import { ContributeForm, type DirectPackage } from "./contribute-form";
import { RequestForm } from "./request-form";
import { t, budgetCategories } from "@/content/patrocinio";
import { roadmap, sponsors } from "@/content/motorsport";
import { seasons } from "@/content/series";
import { listPackages, latestMetrics, publicSupport, sponsorshipPaymentsOpen } from "@/integrations/sponsorship";
import { formatPrice } from "@/lib/format";
import type { Lang } from "@/domain/sponsorship";
import { JsonLd, faqLd } from "@/lib/seo";

const roadmapEn: Record<number, { title: string; note: string; events?: string[] }> = {
  2024: { title: "Debut", note: "Debut in the Spanish Rally Raid Championship (CERTT) with the Pajero: 5th at Rallye TT Jaén Mar de Olivos. Then Lorca, Cierzo and Cuenca." },
  2025: { title: "Time out", note: "A year without racing. Why, I explain in the Objetivo Dakar pilot episode.", events: ["No races"] },
  2026: { title: "Regularity", note: "Classics Rent Services' gravel regularity cup in Catalonia. Five events and a different co-driver at each one." },
  2027: { title: "Going international", note: "Back to the Spanish Rally Raid Championship and the first big African race." },
  2028: { title: "Dakar", note: "The goal the whole project is named after." },
};

const nf = (lang: Lang) => new Intl.NumberFormat(lang === "en" ? "en-GB" : "es-ES");
const df = (lang: Lang, iso: string) => new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));

export async function SponsorshipPage({ lang }: { lang: Lang }) {
  const tx = t[lang];
  const [packages, metrics, support] = await Promise.all([listPackages(), latestMetrics(), publicSupport()]);
  const pilot = seasons[0]?.pilot?.youtubeId;
  const name = (id: string) => packages.find((p) => p.id === id)?.i18n[lang]?.name ?? id;

  const direct: DirectPackage[] = packages
    .filter((p) => p.directCheckout && p.priceCents != null)
    .map((p) => ({ id: p.id, name: p.i18n[lang]?.name ?? p.id, perk: p.i18n[lang]?.perk ?? "", priceCents: p.priceCents! }));
  const onRequest = packages.filter((p) => !p.directCheckout);

  const m = (platform: string, metric: string) => metrics.find((x) => x.platform === platform && x.metric === metric);
  const networks = [
    { id: "instagram", label: "Instagram", unit: tx.followers },
    { id: "youtube", label: "YouTube", unit: tx.subscribers },
    { id: "tiktok", label: "TikTok", unit: tx.followers },
    { id: "facebook", label: "Facebook", unit: tx.followers },
  ].map((n) => ({ ...n, m: m(n.id, "followers") })).filter((n) => n.m);
  const community = networks.reduce((s, n) => s + (n.m?.value ?? 0), 0);
  const peak = ["instagram", "facebook"].map((p) => m(p, "views_day")).filter(Boolean);
  const peakSum = peak.reduce((s, x) => s + (x?.value ?? 0), 0);
  const lastUpdate = metrics.map((x) => x.measuredOn).sort().at(-1);

  const requestOptions = [
    ...onRequest.map((p) => ({ id: p.id, label: `${name(p.id)} · ${p.priceCents ? formatPrice(p.priceCents) : p.minCents ? `${tx.from} ${formatPrice(p.minCents)}` : tx.bespoke}` })),
    ...tx.otherWays.map((o) => ({ id: o.kind, label: o.title })),
  ];
  const partners = sponsors.filter((s) => s.tier !== "referido");

  return (
    <>
      <JsonLd data={faqLd(tx.faq.map((f) => ({ q: f.q, a: f.a })))} />

      {/* Cabecera */}
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-ink text-paper">
        <Image src="/media/patrocinio-hero.jpg" alt={lang === "en" ? "The 1989 Mitsubishi Pajero racing on a gravel stage" : "El Mitsubishi Pajero de 1989 en un tramo de tierra"} fill priority unoptimized sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
        <Container className="pb-16 pt-40 lg:pb-24">
          <p className="inline-block -skew-x-12 bg-racing px-4 py-1.5 text-sm font-bold uppercase tracking-[0.16em]"><span className="inline-block skew-x-12">{tx.kicker}</span></p>
          <h1 className="t-display mt-6 max-w-[16ch] text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95]">
            {tx.title} <span className="text-racing-bright">{tx.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg text-paper/85 sm:text-xl">{tx.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#aportar" className="inline-flex h-14 items-center rounded-[var(--radius-btn)] bg-racing px-7 text-lg font-semibold text-paper hover:bg-racing-dark">{tx.ctaPrimary}</a>
            <a href="#empresas" className="inline-flex h-14 items-center rounded-[var(--radius-btn)] bg-paper/15 px-7 text-lg font-medium text-paper backdrop-blur hover:bg-paper/25">{tx.ctaSecondary}</a>
          </div>
          {/* Progreso */}
          <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-paper/20 pt-6 sm:grid-cols-3">
            <div><dt className="t-small uppercase tracking-[0.14em] text-paper/60">{tx.raised}</dt><dd className="mt-1 text-3xl font-semibold">{formatPrice(support.progress.raisedCents)}</dd></div>
            <div><dt className="t-small uppercase tracking-[0.14em] text-paper/60">{tx.supporters}</dt><dd className="mt-1 text-3xl font-semibold">{nf(lang).format(support.progress.supporters)}</dd></div>
            {support.progress.targetCents ? (
              <div className="col-span-2 sm:col-span-1">
                <dt className="t-small uppercase tracking-[0.14em] text-paper/60">{tx.of} {formatPrice(support.progress.targetCents)}</dt>
                <dd className="mt-3 h-2 overflow-hidden rounded-full bg-paper/15"><div className="h-full bg-racing" style={{ width: `${support.progress.percent ?? 0}%` }} /></dd>
              </div>
            ) : (
              <p className="col-span-2 text-sm text-paper/60 sm:col-span-1">{tx.targetPending}</p>
            )}
          </dl>
        </Container>
      </section>

      {/* Historia + vídeo */}
      <section className="on-paper py-20 lg:py-28" aria-labelledby="historia">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="historia" className="t-display">{tx.storyTitle}</h2>
            <div className="mt-6 grid gap-4 text-lg leading-relaxed text-ink/85">{tx.story.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
          </div>
          {pilot && (
            <div>
              <YouTubePlayer id={pilot} title={tx.videoTitle} className="rounded-[8px]" />
              <p className="mt-3 text-sm text-slate">{tx.videoTitle}</p>
            </div>
          )}
        </Container>
      </section>

      {/* Hoja de ruta */}
      <section className="bg-midnight py-20 text-paper lg:py-28" aria-labelledby="ruta">
        <Container>
          <h2 id="ruta" className="t-display">{tx.goalsTitle}</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {roadmap.map((r) => {
              const en = roadmapEn[r.year];
              return (
                <li key={r.year} className={`rounded-[8px] border p-5 ${r.year === 2027 ? "border-racing bg-racing/10" : "border-paper/15"}`}>
                  <p className="text-3xl font-semibold">{r.year}</p>
                  <p className="t-sub mt-2">{lang === "en" ? en?.title : r.title}</p>
                  <p className="mt-1 text-sm text-paper/60">{(lang === "en" && en?.events) || r.events.join(" · ")}</p>
                  <p className="mt-3 text-sm text-paper/80">{lang === "en" ? en?.note : r.note}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Audiencia */}
      {networks.length > 0 && (
        <section className="on-paper py-20 lg:py-28" aria-labelledby="audiencia">
          <Container>
            <h2 id="audiencia" className="t-display">{tx.audienceTitle}</h2>
            <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {networks.map((n) => (
                <div key={n.id} className="rounded-[8px] border border-line-dark p-5">
                  <dt className="t-small uppercase tracking-[0.14em] text-slate">{n.label}</dt>
                  <dd className="mt-2 text-4xl font-semibold">{nf(lang).format(n.m!.value)}</dd>
                  <dd className="text-sm text-slate">{n.unit} · {df(lang, n.m!.measuredOn)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[8px] bg-ink p-6 text-paper">
                <p className="text-4xl font-semibold">{nf(lang).format(community)}</p>
                <p className="text-paper/70">{tx.community}</p>
              </div>
              {peakSum > 0 && (
                <div className="rounded-[8px] bg-racing p-6 text-paper">
                  <p className="text-4xl font-semibold">{nf(lang).format(peakSum)}</p>
                  <p className="text-paper/85">{tx.viewsDay} (Instagram + Facebook, {df(lang, peak[0]!.measuredOn)})</p>
                </div>
              )}
            </div>
            <p className="mt-4 max-w-[80ch] text-sm text-slate">{tx.audienceNote}{lastUpdate ? ` ${tx.updated}: ${df(lang, lastUpdate)}.` : ""}</p>
          </Container>
        </section>
      )}

      {/* Aportar */}
      <section id="aportar" className="scroll-mt-20 border-t border-line-dark bg-mist py-20 text-ink lg:py-28" aria-labelledby="aportar-t">
        <Container>
          <h2 id="aportar-t" className="t-display">{tx.packagesTitle}</h2>
          <p className="mt-3 max-w-[70ch] text-lg text-slate">{tx.packagesLead}</p>
          <div className="mt-10">{direct.length > 0 ? <ContributeForm lang={lang} packages={direct} open={sponsorshipPaymentsOpen()} /> : null}</div>

          {onRequest.length > 0 && (
            <>
            <h3 className="t-sub mt-16">{tx.bizPkTitle}</h3>
            <p className="mt-2 max-w-[70ch] text-slate">{tx.bizPkLead}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {onRequest.map((p) => (
                <li key={p.id} className="flex flex-col rounded-[8px] border border-line-dark bg-paper p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="t-sub">{name(p.id)}</p>
                    <p className="font-semibold">{p.priceCents ? formatPrice(p.priceCents) : p.minCents ? `${tx.from} ${formatPrice(p.minCents)}` : tx.bespoke}</p>
                  </div>
                  <p className="mt-2 flex-1 text-slate">{p.i18n[lang]?.perk}</p>
                  <a href={`?interes=${p.id}#empresas`} className="mt-4 inline-flex h-11 w-fit items-center rounded-[var(--radius-btn)] border border-ink px-5 font-medium hover:bg-ink hover:text-paper">{tx.proposal}</a>
                </li>
              ))}
            </ul>
            </>
          )}

          <h3 className="t-title mt-16">{tx.otherWaysTitle}</h3>
          <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {tx.otherWays.map((o) => (
              <li key={o.kind} className="rounded-[8px] border border-line-dark bg-paper p-5">
                <p className="t-sub">{o.title}</p>
                <p className="mt-2 text-slate">{o.text}</p>
                <a href={`?interes=${o.kind}#empresas`} className="link-u mt-3 inline-block">{tx.ask}</a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Qué compra una marca */}
      <section className="bg-midnight py-20 text-paper lg:py-24" aria-labelledby="marcas">
        <Container>
          <h2 id="marcas" className="t-display">{tx.brandsTitle}</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tx.brands.map((b) => (
              <li key={b.h} className="rounded-[8px] border border-paper/15 p-5">
                <p className="t-sub">{b.h}</p>
                <p className="mt-2 text-paper/75">{b.p}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#empresas" className="inline-flex h-12 items-center rounded-[var(--radius-btn)] bg-paper px-6 font-semibold text-ink hover:bg-paper/90">{tx.ctaSecondary}</a>
            <a href={tx.dossierHref} download className="inline-flex h-12 items-center rounded-[var(--radius-btn)] border border-paper/40 px-6 font-semibold text-paper hover:bg-paper/10">{tx.dossier}</a>
          </div>
        </Container>
      </section>

      {/* En qué se va el dinero */}
      <section className="on-paper py-20 lg:py-24" aria-labelledby="dinero">
        <Container>
          <h2 id="dinero" className="t-display">{tx.moneyTitle}</h2>
          <p className="mt-3 max-w-[70ch] text-lg text-slate">{tx.moneyLead}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {budgetCategories[lang].map((c) => <li key={c} className="rounded-full border border-line-dark px-4 py-2">{c}</li>)}
          </ul>
        </Container>
      </section>

      {/* Muro */}
      <section className="bg-midnight py-20 text-paper lg:py-28" aria-labelledby="muro">
        <Container>
          <h2 id="muro" className="t-display">{tx.wallTitle}</h2>
          {support.wall.length === 0 && support.anonymous === 0 ? (
            <p className="mt-6 text-lg text-paper/70">{tx.wallEmpty}</p>
          ) : (
            <>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-lg">
                {support.wall.map((w, i) => <li key={`${w.name}-${i}`} className="font-medium">{w.name}</li>)}
              </ul>
              {support.anonymous > 0 && <p className="mt-4 text-paper/60">{tx.anonymous(support.anonymous)}</p>}
            </>
          )}
          <h3 className="t-small mt-16 uppercase tracking-[0.14em] text-paper/60">{tx.partnersTitle}</h3>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-xl font-semibold">
            {partners.map((s) => <li key={s.id}>{s.url ? <a href={s.url} target="_blank" rel="noopener" className="hover:underline">{s.name}</a> : s.name}</li>)}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="on-paper py-20 lg:py-28" aria-labelledby="faq">
        <Container>
          <h2 id="faq" className="t-display">{tx.faqTitle}</h2>
          <dl className="mt-10 grid max-w-[80ch] gap-8">
            {tx.faq.map((f) => (
              <div key={f.q}>
                <dt className="t-sub">{f.q}</dt>
                <dd className="mt-2 text-lg text-slate">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Empresas */}
      <section id="empresas" className="scroll-mt-20 bg-ink py-20 text-paper lg:py-28" aria-labelledby="empresas-t">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="empresas-t" className="t-display">{tx.contactTitle}</h2>
            <p className="mt-4 text-lg text-paper/75">{tx.contactLead}</p>
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-[8px] lg:block">
              <Image src="/media/patrocinio-coche.jpg" alt={lang === "en" ? "The Pajero at the start ramp with sponsor stickers" : "El Pajero en la salida con los adhesivos de los patrocinadores"} fill unoptimized sizes="40vw" className="object-cover" />
            </div>
          </div>
          <RequestForm lang={lang} options={requestOptions} />
        </Container>
      </section>
    </>
  );
}
