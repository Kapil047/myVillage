// ─── News Store ──────────────────────────────────────────────────────────────
import { allNewsItems } from "@/app/helper/newsData";
import type { NewsItem } from "@/app/interfaces/News";

const NEWS_KEY = "mdv_news";

export function getStoredNews(): NewsItem[] {
  if (typeof window === "undefined") return allNewsItems;
  const raw = localStorage.getItem(NEWS_KEY);
  if (!raw) {
    localStorage.setItem(NEWS_KEY, JSON.stringify(allNewsItems));
    return allNewsItems;
  }
  try { return JSON.parse(raw) as NewsItem[]; }
  catch { return allNewsItems; }
}

export function upsertNews(item: NewsItem): NewsItem[] {
  const list = getStoredNews();
  const idx = list.findIndex((n) => n.id === item.id);
  if (idx >= 0) list[idx] = item; else list.push(item);
  localStorage.setItem(NEWS_KEY, JSON.stringify(list));
  return list;
}

export function deleteStoredNews(id: number): NewsItem[] {
  const list = getStoredNews().filter((n) => n.id !== id);
  localStorage.setItem(NEWS_KEY, JSON.stringify(list));
  return list;
}

export function resetNews(): NewsItem[] {
  localStorage.setItem(NEWS_KEY, JSON.stringify(allNewsItems));
  return allNewsItems;
}

export function generateNewsId(): number {
  const list = getStoredNews();
  return list.length > 0 ? Math.max(...list.map((n) => n.id)) + 1 : 1;
}
