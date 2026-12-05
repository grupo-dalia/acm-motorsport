import Link from "next/link";
import { Container } from "@/components/ui/container";
import { contributionStatus } from "@/integrations/sponsorship";
import { t, spPaths } from "@/content/patrocinio";
import { absoluteUrl } from "@/lib/site";
import type { Lang } from "@/domain/sponsorship";

/**
 * Página de vuelta de Stripe. NO marca nada como pagado: solo enseña el estado que ha dejado el webhook.
 */
export async function SponsorshipThanks({ lang, reference }: { lang: Lang; reference: string | null }) {
  const tx = t[lang].thanks;
  const status = reference && /^SP-[2-9A-Z]{8}$/.test(reference) ? await contributionStatus(reference) : null;
  const url = absoluteUrl(`${spPaths[lang].page}?utm_source=share&utm_medium=social&utm_campaign=colaborador`);
  const share = `https://wa.me/?text=${encodeURIComponent(`${tx.shareText} ${url}`)}`;
  return (
    <section className="bg-midnight text-paper">
      <Container className="py-32 lg:py-40">
        <h1 className="t-display max-w-[18ch]">{tx.title}</h1>
        <p className="mt-6 max-w-[56ch] text-xl text-paper/80">{status === "paid" ? tx.paid : tx.lead}</p>
        {reference && <p className="mt-2 text-sm text-paper/50">{reference}</p>}
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={share} target="_blank" rel="noopener" className="inline-flex h-14 items-center rounded-[var(--radius-btn)] bg-racing px-7 text-lg font-semibold text-paper hover:bg-racing-dark">{tx.share} · WhatsApp</a>
          <Link href={spPaths[lang].page} className="inline-flex h-14 items-center rounded-[var(--radius-btn)] bg-paper/15 px-7 text-lg font-medium text-paper hover:bg-paper/25">{tx.back}</Link>
        </div>
      </Container>
    </section>
  );
}
