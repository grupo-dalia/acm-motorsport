import { ShopPage, shopMetadata } from "@/components/shop/pages/shop-page";

export const generateMetadata = () => shopMetadata("en");

export default function Page() {
  return <ShopPage locale="en" />;
}
