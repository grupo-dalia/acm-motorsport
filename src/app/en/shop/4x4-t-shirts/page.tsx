import { Tees4x4Page, tees4x4Metadata } from "@/components/shop/pages/tees-4x4-page";

export const generateMetadata = () => tees4x4Metadata("en");

export default function Page() {
  return <Tees4x4Page locale="en" />;
}
