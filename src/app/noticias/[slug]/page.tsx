import { ArticlePage, articleMetadata, articleStaticParams, type Params } from "@/components/news/article-page";

export const generateStaticParams = () => articleStaticParams("es");
export const generateMetadata = ({ params }: { params: Params }) => articleMetadata(params, "es");

export default function Page({ params }: { params: Params }) {
  return <ArticlePage params={params} locale="es" />;
}
