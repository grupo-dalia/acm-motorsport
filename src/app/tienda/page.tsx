import { ShopPage, shopMetadata } from "@/components/shop/pages/shop-page";

export const generateMetadata = () => shopMetadata("es");

export default function Page() {
  return <ShopPage locale="es" />;
}
