// ─── Village Info Store ───────────────────────────────────────────────────────
export interface VillageInfoData {
  name: string;
  district: string;
  state: string;
  pincode: string;
}

export interface LeaderData {
  id: number;
  name: string;
  title: string;
  servingSince: number;
  tenureStart: number;
  tenureEnd: string;
  photoUrl: string;
  description: string;
}

export interface FactData {
  id: number;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

const VILLAGE_KEY = "mdv_village_info";
const LEADERS_KEY = "mdv_leaders";
const FACTS_KEY = "mdv_facts";

const seedVillage: VillageInfoData = {
  name: "Saranpur", district: "Hisar", state: "Haryana", pincode: "125050",
};

const seedLeaders: LeaderData[] = [
  { id: 1, name: "Shri Ram Singh Rajput", title: "Sarpanch (Panchayat President)", servingSince: 2020, tenureStart: 2024, tenureEnd: "Present", photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", description: "Serving Saranpur village since 2020, Shri Ram Singh Rajput has been instrumental in bringing digital initiatives and infrastructure development to our community." },
  { id: 2, name: "Shri Meherchand", title: "Ex-Sarpanch", servingSince: 2015, tenureStart: 2015, tenureEnd: "2020", photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80", description: "As the former Sarpanch of Saranpur from 2015 to 2020, He played a vital role in laying the foundation for the village's development." },
];

const seedFacts: FactData[] = [
  { id: 1, value: 3200, suffix: "+", label: "Population", description: "Residents call Sarangpur home" },
  { id: 2, value: 1200, suffix: "+", label: "Acres", description: "Of fertile agricultural land" },
  { id: 3, value: 12, suffix: "+", label: "Main Crops", description: "Wheat, Mustard & Rice" },
  { id: 4, value: 1, suffix: "", label: "District", description: "Hisar, Haryana" },
];

// ── Village Info ──
export function getStoredVillage(): VillageInfoData {
  if (typeof window === "undefined") return seedVillage;
  const raw = localStorage.getItem(VILLAGE_KEY);
  if (!raw) { localStorage.setItem(VILLAGE_KEY, JSON.stringify(seedVillage)); return seedVillage; }
  try { return JSON.parse(raw) as VillageInfoData; } catch { return seedVillage; }
}
export function saveVillage(data: VillageInfoData): void {
  localStorage.setItem(VILLAGE_KEY, JSON.stringify(data));
}
export function resetVillage(): VillageInfoData {
  localStorage.setItem(VILLAGE_KEY, JSON.stringify(seedVillage));
  return seedVillage;
}

// ── Leaders ──
export function getStoredLeaders(): LeaderData[] {
  if (typeof window === "undefined") return seedLeaders;
  const raw = localStorage.getItem(LEADERS_KEY);
  if (!raw) { localStorage.setItem(LEADERS_KEY, JSON.stringify(seedLeaders)); return seedLeaders; }
  try { return JSON.parse(raw) as LeaderData[]; } catch { return seedLeaders; }
}
export function upsertLeader(item: LeaderData): LeaderData[] {
  const list = getStoredLeaders();
  const idx = list.findIndex((l) => l.id === item.id);
  if (idx >= 0) list[idx] = item; else list.push(item);
  localStorage.setItem(LEADERS_KEY, JSON.stringify(list));
  return list;
}
export function deleteStoredLeader(id: number): LeaderData[] {
  const list = getStoredLeaders().filter((l) => l.id !== id);
  localStorage.setItem(LEADERS_KEY, JSON.stringify(list));
  return list;
}
export function generateLeaderId(): number {
  const list = getStoredLeaders();
  return list.length > 0 ? Math.max(...list.map((l) => l.id)) + 1 : 1;
}

// ── Facts ──
export function getStoredFacts(): FactData[] {
  if (typeof window === "undefined") return seedFacts;
  const raw = localStorage.getItem(FACTS_KEY);
  if (!raw) { localStorage.setItem(FACTS_KEY, JSON.stringify(seedFacts)); return seedFacts; }
  try { return JSON.parse(raw) as FactData[]; } catch { return seedFacts; }
}
export function upsertFact(item: FactData): FactData[] {
  const list = getStoredFacts();
  const idx = list.findIndex((f) => f.id === item.id);
  if (idx >= 0) list[idx] = item; else list.push(item);
  localStorage.setItem(FACTS_KEY, JSON.stringify(list));
  return list;
}
export function deleteStoredFact(id: number): FactData[] {
  const list = getStoredFacts().filter((f) => f.id !== id);
  localStorage.setItem(FACTS_KEY, JSON.stringify(list));
  return list;
}
export function generateFactId(): number {
  const list = getStoredFacts();
  return list.length > 0 ? Math.max(...list.map((f) => f.id)) + 1 : 1;
}
export function resetVillageData(): void {
  localStorage.setItem(VILLAGE_KEY, JSON.stringify(seedVillage));
  localStorage.setItem(LEADERS_KEY, JSON.stringify(seedLeaders));
  localStorage.setItem(FACTS_KEY, JSON.stringify(seedFacts));
}
