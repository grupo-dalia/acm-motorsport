import { NewsIndexIntl, newsIndexMetadata } from "@/components/intl/news-index";

export const metadata = newsIndexMetadata("en");
export default function Page() {
  return <NewsIndexIntl locale="en" />;
}
