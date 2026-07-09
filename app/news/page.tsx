import { getAllNewsArticles } from "@/lib/apiUrls";
import NewsPage from "@/views/NewsPage";

const getNews = async () => {
  try {
    const response = await getAllNewsArticles();
    // Strapi format se data extract karo
    const formattedData = response.data.map((item: any) => ({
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
    }));
    return formattedData || [];
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
};

export default async function News() {
  const data = await getNews();
  // console.log("✅ News data loaded:", data.length, "items");
  return <NewsPage data={data} />;
}