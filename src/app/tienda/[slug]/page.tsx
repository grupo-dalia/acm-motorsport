import { ProductPage, productMetadata, productStaticParams, type Params } from "@/components/shop/pages/product-page";

export const generateStaticParams = productStaticParams;
export const generateMetadata = ({ params }: { params: Params }) => productMetadata(params, "es");

export default function Page({ params }: { params: Params }) {
  return <ProductPage params={params} locale="es" />;
}
