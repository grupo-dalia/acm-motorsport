import { HomeIntl, homeMetadata } from "@/components/intl/home-page";

export const metadata = homeMetadata("en");
export default function Page() {
  return <HomeIntl locale="en" />;
}
