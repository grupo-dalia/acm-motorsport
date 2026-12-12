import { ShopPage, shopMetadata } from "@/components/shop/pages/shop-page";

export const generateMetadata = () => shopMetadata("en");

export default function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <ShopPage searchParams={searchParams} locale="en" />;
}
