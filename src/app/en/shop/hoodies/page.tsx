import { HoodiesPage, hoodiesMetadata } from "@/components/shop/pages/hoodies-page";

export const generateMetadata = () => hoodiesMetadata("en");

export default function Page() {
  return <HoodiesPage locale="en" />;
}
