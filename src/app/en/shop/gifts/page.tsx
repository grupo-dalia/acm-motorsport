import { GiftsPage, giftsMetadata } from "@/components/shop/pages/gifts-page";

export const generateMetadata = () => giftsMetadata("en");

export default function Page() {
  return <GiftsPage locale="en" />;
}
