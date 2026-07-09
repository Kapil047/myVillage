export interface NewsItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: any;
  category: string;
  date: string;
  image: string;
  readTime?: string;
  isFeatured?: boolean;
}