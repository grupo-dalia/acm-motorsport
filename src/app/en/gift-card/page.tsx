import { GiftCardPage, giftCardMetadata } from "@/components/gift/gift-card-page";

export const metadata = giftCardMetadata("en");

export default function Page() {
  return <GiftCardPage locale="en" />;
}
