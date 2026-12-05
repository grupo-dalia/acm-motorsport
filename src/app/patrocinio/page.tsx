import type { Metadata } from "next";
import { SponsorshipPage } from "@/components/patrocinio/sponsorship-page";
import { t, spPaths } from "@/content/patrocinio";
import { JsonLd, breadcrumbLd, pageMetadata } from "@/lib/seo";

/** Contador y muro casi en directo: se regenera cada 5 minutos. */
export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: t.es.meta.title,
  description: t.es.meta.description,
  path: spPaths.es.page,
  image: "/media/garrotxa-pajero-tramo.jpg",
  languages: { es: spPaths.es.page, en: spPaths.en.page, "x-default": spPaths.es.page },
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Patrocinio", href: spPaths.es.page }])} />
      <SponsorshipPage lang="es" />
    </>
  );
}
