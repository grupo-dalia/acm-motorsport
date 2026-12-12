import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/shop/product-card";
import { catalog } from "@/integrations/commerce";
import { localizeProduct } from "@/i18n/product";
import { pageMetadata } from "@/lib/seo";
import { languagesFor } from "@/i18n/config";

export const metadata: Metadata = pageMetadata({
  title: "ACM Motorsport: a 1989 Mitsubishi Pajero on the road to Dakar",
  description: "Andrés Cubero Moreno races a 1989 Mitsubishi Pajero in Spain with one goal: the Dakar Rally. Official merch shipped worldwide, sponsorship and workshop manuals.",
  path: "/en",
  languages: languagesFor("home"),
  locale: "en_US",
});

const sections = [
  { href: "/en/shop", title: "Shop", text: "T-shirts and hoodies with off-road, rally and car culture designs. Printed on demand and shipped worldwide." },
  { href: "/en/sponsorship", title: "Sponsorship", text: "Put your name or your brand on the car and join the road to the 2028 Dakar." },
  { href: "/en/manuals", title: "Manuals", text: "Free Mitsubishi Pajero 4D56 workshop data: torque settings, clearances and specs." },
];

export default async function HomeEn() {
  const products = (await catalog.listProducts()).filter((p) => p.featured).slice(0, 4).map((p) => localizeProduct(p, "en"));
  return (
    <>
      <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-midnight text-paper">
        <Image src="/media/patrocinio-hero.jpg" alt="ACM Motorsport's 1989 Mitsubishi Pajero on a rally stage" fill priority unoptimized className="-z-10 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
        <Container className="pb-20 pt-40">
          <p className="t-small font-semibold uppercase tracking-[0.14em] text-racing">Road to Dakar</p>
          <h1 className="t-hero mt-4 max-w-[16ch]">A 1989 Pajero, one driver and the Dakar Rally as the goal.</h1>
          <p className="t-lead mt-6 max-w-[52ch] text-steel">
            I&apos;m Andrés Cubero Moreno. I race a classic Mitsubishi Pajero in the Spanish Rally Raid Championship and film every step on YouTube. The merch, the sponsors and the community keep the car moving.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/en/shop" className="inline-flex h-12 items-center rounded-[var(--radius-btn)] bg-racing px-6 font-semibold text-paper hover:bg-racing-dark">Shop the merch</Link>
            <Link href="/en/sponsorship" className="inline-flex h-12 items-center rounded-[var(--radius-btn)] border border-paper/40 px-6 font-semibold hover:bg-paper/10">Become a sponsor</Link>
          </div>
        </Container>
      </section>

      <section className="on-paper py-20 lg:py-28">
        <Container>
          <ul className="grid gap-4 md:grid-cols-3">
            {sections.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="block h-full rounded-[8px] bg-mist p-6 no-underline hover:bg-[#d9dfe8]">
                  <p className="t-title">{s.title} <span aria-hidden>→</span></p>
                  <p className="mt-3 text-slate">{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>

          {products.length > 0 && (
            <div className="mt-20">
              <h2 className="t-display">Best sellers</h2>
              <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
                {products.map((p) => <ProductCard key={p.id} product={p} locale="en" />)}
              </div>
              <Link href="/en/shop" className="link-u mt-10 inline-block">See the whole shop</Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
