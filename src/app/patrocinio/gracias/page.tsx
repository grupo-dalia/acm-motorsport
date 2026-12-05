import type { Metadata } from "next";
import { SponsorshipThanks } from "@/components/patrocinio/thanks";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Gracias", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  return <SponsorshipThanks lang="es" reference={ref ?? null} />;
}
