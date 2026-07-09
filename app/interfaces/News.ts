export interface NewsItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: string[];
  category: string;
  date: string;
  image: string;
  readTime?: string;
}