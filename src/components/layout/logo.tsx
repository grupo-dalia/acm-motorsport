import Link from "next/link";
import { ASPA, ASPA_VIEWBOX } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** El aspa sola (cruz de San Andrés con el hueco de la tuerca). Hereda el color del texto. */
export function Aspa({ className }: { className?: string }) {
  return (
    <svg viewBox={ASPA_VIEWBOX} aria-hidden="true" focusable="false" className={className}>
      <path d={ASPA} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/** Logo de la web: el aspa en rojo, el mismo emblema que el icono y los avatares de redes. */
export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} aria-label="ACM Motorsport" className={cn("-m-2 inline-flex p-2 text-brand", className)}>
      <Aspa className="h-[35px] w-auto lg:h-10" />
    </Link>
  );
}
