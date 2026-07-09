import { getNewsArticlesBySlug, getAllNewsArticles } from "@/lib/apiUrls";
import NewsDetailPage from "@/views/NewsDetailPage";
import { notFound } from "next/navigation";
import { NewsItem } from "@/app/interfaces/News";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const getNewsDetailData = async (slug: string): Promise<NewsItem[] | null> => {
  try {
    const response = await getNewsArticlesBySlug(slug);
    const newsData = response.data?.[0];

    if (!newsData) {
      return null;
    }
 
    const formattedDetail: NewsItem = {
      id: newsData.id,
      title: newsData.attributes.title,
      slug: newsData.attributes.slug,
      description: newsData.attributes.description,
      content: newsData.attributes.content,
      category: newsData.attributes.category,
      date: newsData.attributes.date,
      image: newsData.attributes.image?.data?.attributes?.url || '',
      readTime: newsData.attributes.readTime,
      isFeatured: newsData.attributes.isFeatured || false,
    };

    let allNews: NewsItem[] = [];
    try {
      const allResponse = await getAllNewsArticles();
      allNews = allResponse.data
        .map((item: any) => ({
          id: item.id,
          title: item.attributes.title,
          slug: item.attributes.slug,
          description: item.attributes.description,
          content: item.attributes.content,
          category: item.attributes.category,
          date: item.attributes.date,
          image: item.attributes.image?.data?.attributes?.url || '',
          readTime: item.attributes.readTime,
          isFeatured: item.attributes.isFeatured || false,
        }))
        .filter((item: NewsItem) => item.slug !== slug);
    } catch (e) {
      console.error("Error fetching all news for related section:", e);
    }

    return [formattedDetail, ...allNews];
  } catch (error) {
    console.error("Error fetching news detail:", error);
    return null;
  }
};

export default async function NewsDetail({ params }: PageProps) {
  const { slug } = await params;
  const data = await getNewsDetailData(slug);

  if (!data) {
    notFound();
  }

  // console.log("📰 News detail loaded:", data[0]?.title || "Not found");
  return <NewsDetailPage data={data} />;
}