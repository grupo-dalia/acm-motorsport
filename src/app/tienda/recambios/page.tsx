import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { RecambiosBrowser } from "@/components/shop/recambios-browser";
import { partBrands, partCategories, partVehicles, spareParts } from "@/content/recambios";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Recambios 4x4 por marca y modelo",
  description: "Recambios para Mitsubishi Pajero 2.5 TD 4D56 y Lada Niva: distribución, bomba de agua, filtros, frenos, embrague y más, con el catálogo de Euro4x4parts.",
  path: "/tienda/recambios",
  image: "/tienda/recambios/opengraph-image",
});

/** Estática a propósito: el filtro va en el navegador (ver RecambiosBrowser). No leer `searchParams` aquí. */
export default function RecambiosPage() {
  return (
    <>
      <PageHero
        tone="paper"
        title="Recambios."
        lead="Lo que montamos en el taller, por marca y modelo. Se compra en Euro4x4parts, nuestro patrocinador."
        crumbs={[{ label: "Tienda", href: "/tienda" }, { label: "Recambios", href: "/tienda/recambios" }]}
      />
      <section className="on-paper pb-24 lg:pb-36">
        <Container>
          <RecambiosBrowser partBrands={partBrands} partVehicles={partVehicles} partCategories={partCategories} spareParts={spareParts} />

          <p className="mt-20 max-w-[80ch] t-small text-slate">
            Fotos, referencias y precios de Euro4x4parts; pueden cambiar, el precio bueno es el de su web. Euro4x4parts es patrocinador de ACM Motorsport. Mitsubishi, Pajero, Lada y Niva son marcas de sus propietarios: los logotipos solo indican para qué coche es cada recambio, sin relación con los fabricantes.
          </p>
        </Container>
      </section>
    </>
  );
}

