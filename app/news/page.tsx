import { getAllNewsArticles } from "@/lib/apiUrls";
import NewsPage from "@/views/NewsPage";
const getNews = async () => {
  try {
    const response = await getAllNewsArticles();
    const data = await response
    return data.data || [];
  } catch (error) {
    console.error(error);
    console.error("Error fetching programs:", error);
  }
}
export default async function News() {
  const data = await getNews()

  return <NewsPage data={data} />;
}
