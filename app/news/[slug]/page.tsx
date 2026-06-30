import { getNewsArticlesBySlug } from "@/lib/apiUrls";
import NewsDetailPage from "@/views/NewsDetailPage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const getNewsDetailData = async (slug: string) => {
  try {
    const responce = await getNewsArticlesBySlug(slug)
    const data = await responce
    return data.data || [];
  } catch (error) {
    console.error(error);
    console.error("Error fetching programs:", error);
  }
}

export default async function NewsDetail({ params }: PageProps) {
  const { slug } = await params;
  const data = await getNewsDetailData(slug)

  return <NewsDetailPage data={data} />;
}
