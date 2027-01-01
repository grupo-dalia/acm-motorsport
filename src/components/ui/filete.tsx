import { cn } from "@/lib/utils";

/**
 * Filete del Pajero (manual de marca, pág. 17): blanco y rojo con el salto del ángulo del aspa.
 * Solo se estiran los tramos rectos; el corte conserva su proporción.
 */
export function Filete({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-[23px] w-full overflow-hidden", className)} aria-hidden="true">
      <svg viewBox="0 0 10 46" preserveAspectRatio="none" className="h-full min-w-0 flex-[3]">
        <path d="M0 0H10V11H0Z" fill="#fff" />
        <path d="M0 16H10V22H0Z" className="fill-brand" />
      </svg>
      <svg viewBox="460 0 90 46" className="-mx-px h-full w-[45px] shrink-0">
        <path d="M550 24H544L516 8L497 15L471 0H460V11H468L496 27L515 20L541 35H550Z" fill="#fff" />
        <path d="M550 40H540L514 25L495 32L467 16H460V22H465L494 39L513 32L538 46H550Z" className="fill-brand" />
      </svg>
      <svg viewBox="0 0 10 46" preserveAspectRatio="none" className="h-full min-w-0 flex-[2]">
        <path d="M0 24H10V35H0Z" fill="#fff" />
        <path d="M0 40H10V46H0Z" className="fill-brand" />
      </svg>
    </div>
  );
}
