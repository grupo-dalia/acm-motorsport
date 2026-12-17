import Link from "next/link";
import { cn } from "@/lib/utils";

/** Logotipo tipográfico provisional. Sustituir por el vectorial oficial cuando exista. */
export function Logo({ className, href = "/", compact = false }: { className?: string; href?: string; /** En móvil deja solo "ACM" a la vista, para que quepan idioma, cesta y menú. */ compact?: boolean }) {
  return (
    <Link href={href} className={cn("inline-flex items-baseline gap-2.5", className)}>
      <span className="font-[family-name:var(--font-display)] text-[1.45rem] font-[680] leading-none tracking-[-0.03em] [font-stretch:125%]">ACM</span>{" "}
      <span className={cn("text-[0.95rem] font-medium leading-none opacity-70", compact && "max-sm:sr-only")}>Motorsport</span>
    </Link>
  );
}
