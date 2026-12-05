import type { Metadata } from "next";
import { SponsorshipPage } from "@/components/patrocinio/sponsorship-page";
import { t, spPaths } from "@/content/patrocinio";
import { JsonLd, breadcrumbLd, pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: t.en.meta.title,
  description: t.en.meta.description,
  path: spPaths.en.page,
  image: "/media/garrotxa-pajero-tramo.jpg",
  locale: "en_GB",
  languages: { es: spPaths.es.page, en: spPaths.en.page, "x-default": spPaths.es.page },
});

export default function Page() {
  return (
    <div lang="en">
      <JsonLd data={breadcrumbLd([{ label: "Sponsorship", href: spPaths.en.page }])} />
      <SponsorshipPage lang="en" />
    </div>
  );
}
