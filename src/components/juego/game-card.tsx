import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import { gameT } from "@/i18n/juego";
import { cn } from "@/lib/utils";

/** Tarjeta que lleva al juego desde la portada, las guías de rally y la tienda. */
export function GameCard({ locale = "es", className }: { locale?: Locale; className?: string }) {
  const t = gameT(locale);
  return (
    <Link href={href(locale, "game")} prefetch={false} className={cn("group relative isolate flex min-h-[220px] items-end overflow-hidden rounded-[8px] bg-midnight p-6 text-paper no-underline sm:p-8", className)}>
      <Image src="/juego/portada.jpg" alt="" fill sizes="(min-width: 1024px) 920px, 100vw" className="-z-10 object-cover object-[60%_50%] transition-transform duration-700 group-hover:scale-[1.03]" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/70 to-transparent" />
      <span className="max-w-[38ch]">
        <span className="t-title block">{t.cardTitle}</span>
        <span className="mt-2 block text-paper/85">{t.cardText}</span>
        <span className="mt-5 inline-flex h-11 items-center rounded-[var(--radius-btn)] bg-racing px-5 font-semibold group-hover:bg-racing-dark">{t.play}</span>
      </span>
    </Link>
  );
}
