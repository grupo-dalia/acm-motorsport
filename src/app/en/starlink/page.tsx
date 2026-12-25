import { StarlinkPage, starlinkMetadata } from "@/components/starlink/starlink-page";

export const metadata = starlinkMetadata("en");

export default function Page() {
  return <StarlinkPage locale="en" />;
}
