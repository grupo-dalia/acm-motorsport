import { GiftCardPage, giftCardMetadata } from "@/components/gift/gift-card-page";

export const metadata = giftCardMetadata("es");

export default function Page() {
  return <GiftCardPage locale="es" />;
}
