import { SuccessPage, successMetadata, type SuccessSP } from "@/components/shop/pages/success-page";

export const metadata = successMetadata("en");

export default function Page({ searchParams }: { searchParams: SuccessSP }) {
  return <SuccessPage searchParams={searchParams} locale="en" />;
}
