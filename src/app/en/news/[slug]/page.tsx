import { ArticlePage, articleMetadata, articleStaticParams, type Params } from "@/components/news/article-page";

export const generateStaticParams = () => articleStaticParams("en");
export const dynamicParams = false;
export const generateMetadata = ({ params }: { params: Params }) => articleMetadata(params, "en");

export default function Page({ params }: { params: Params }) {
  return <ArticlePage params={params} locale="en" />;
}
