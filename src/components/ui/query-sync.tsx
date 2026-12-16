"use client";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";

function Sync({ onChange }: { onChange: (query: string) => void }) {
  const query = useSearchParams().toString();
  useEffect(() => onChange(query), [query, onChange]);
  return null;
}

/**
 * Avisa de los filtros de la URL (?categoria=…) sin leerlos en el servidor. Leer `searchParams` en la página obliga
 * a Vercel a calcularla entera en cada visita (y en cada precarga de un enlace); así la página es estática.
 * `onChange` debe ser estable (un setState vale).
 */
export function QuerySync({ onChange }: { onChange: (query: string) => void }) {
  return <Suspense fallback={null}><Sync onChange={onChange} /></Suspense>;
}
