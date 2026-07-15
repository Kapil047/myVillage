// ─── Festival Store ───────────────────────────────────────────────────────────
export interface FestivalItem {
  id: number;
  title: string;
  image: string;
  description: string;
  category: string;
}

const seedFestivals: FestivalItem[] = [
  { id: 1, title: "Holi Celebration", image: "https://images.unsplash.com/photo-1576398289164-c48dc021b4e1?w=600&q=80", description: "The festival of colors brings the entire village together with music, dance, and traditional sweets.", category: "Festival" },
  { id: 2, title: "Village Fair (Mela)", image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80", description: "Annual village fair featuring local crafts, food stalls, and cultural performances.", category: "Annual Event" },
  { id: 3, title: "Community Gatherings", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80", description: "Regular community meetings and celebrations that strengthen our village bonds.", category: "Community" },
  { id: 4, title: "Village Youth Sports Meet", image: "https://images.unsplash.com/photo-1461896836934-28f9c9fba8f5?w=800&q=80", description: "Annual sports competition for village youth including cricket, kabaddi, and athletics.", category: "community" },
  { id: 5, title: "Basant Panchami Celebration", image: "https://images.unsplash.com/photo-1545486332-9e0999c535b2?w=800&q=80", description: "Traditional Basant Panchami celebration with Saraswati Puja and cultural programs.", category: "festival" },
  { id: 6, title: "Republic Day Celebration", image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800&q=80", description: "Flag hoisting ceremony and cultural programs by school children.", category: "community" },
  { id: 7, title: "Monthly Panchayat Meeting", image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=800&q=80", description: "Monthly meeting to discuss village development projects and community issues.", category: "panchayat" },
  { id: 8, title: "Free Health Check-up Camp", image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80", description: "Free health screening including blood pressure, diabetes, and eye check-up for all villagers.", category: "health" },
  { id: 9, title: "Organic Farming Workshop", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80", description: "Learn modern organic farming techniques and sustainable agriculture practices.", category: "community" },
];

const FESTIVAL_KEY = "mdv_festivals";

export function getStoredFestivals(): FestivalItem[] {
  if (typeof window === "undefined") return seedFestivals;
  const raw = localStorage.getItem(FESTIVAL_KEY);
  if (!raw) { localStorage.setItem(FESTIVAL_KEY, JSON.stringify(seedFestivals)); return seedFestivals; }
  try { return JSON.parse(raw) as FestivalItem[]; } catch { return seedFestivals; }
}

export function upsertFestival(item: FestivalItem): FestivalItem[] {
  const list = getStoredFestivals();
  const idx = list.findIndex((f) => f.id === item.id);
  if (idx >= 0) list[idx] = item; else list.push(item);
  localStorage.setItem(FESTIVAL_KEY, JSON.stringify(list));
  return list;
}

export function deleteStoredFestival(id: number): FestivalItem[] {
  const list = getStoredFestivals().filter((f) => f.id !== id);
  localStorage.setItem(FESTIVAL_KEY, JSON.stringify(list));
  return list;
}

export function resetFestivals(): FestivalItem[] {
  localStorage.setItem(FESTIVAL_KEY, JSON.stringify(seedFestivals));
  return seedFestivals;
}

export function generateFestivalId(): number {
  const list = getStoredFestivals();
  return list.length > 0 ? Math.max(...list.map((f) => f.id)) + 1 : 1;
}
