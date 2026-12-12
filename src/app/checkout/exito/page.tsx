import { SuccessPage, successMetadata, type SuccessSP } from "@/components/shop/pages/success-page";

export const metadata = successMetadata("es");

export default function Page({ searchParams }: { searchParams: SuccessSP }) {
  return <SuccessPage searchParams={searchParams} locale="es" />;
}
