// Strapi API Integration for Smart Village Platform

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

// =============================================================================
// TYPES - Strapi Response Wrappers
// =============================================================================

interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

interface StrapiData<T> {
  id: number;
  attributes: T;
}

interface StrapiMedia {
  data: {
    id: number;
    attributes: {
      url: string;
      alternativeText: string | null;
      width: number;
      height: number;
      formats?: {
        thumbnail?: { url: string };
        small?: { url: string };
        medium?: { url: string };
        large?: { url: string };
      };
    };
  } | null;
}

// =============================================================================
// CONTENT TYPE INTERFACES
// =============================================================================

// Single Types
export interface Homepage {
  heroTitle: string;
  heroSubtitle: string;
  heroBadgeText: string;
  heroButtonPrimary: string;
  heroButtonSecondary: string;
  heroSlides: { image: StrapiMedia; alt: string }[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  seo?: SEOComponent;
}

export interface VillageInfo {
  villageName: string;
  description: string;
  population: string;
  area: string;
  mainCrops: string;
  panchayatHeadName: string;
  panchayatHeadPhoto: StrapiMedia;
  mapEmbedUrl: string;
  address: string;
  state: string;
  district: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logo: StrapiMedia;
  footerDescription: string;
  copyrightText: string;
  socialLinks: SocialLink[];
  contactEmail: string;
  contactPhone: string;
}

// Collection Types
export interface NewsArticle {
  title: string;
  slug: string;
  description: string;
  content: string;
  category: 'Panchayat' | 'Events' | 'Farming' | 'Schemes' | 'Health' | 'Education';
  date: string;
  image: StrapiMedia;
  readTime: string;
  isFeatured: boolean;
  publishedAt: string;
  seo?: SEOComponent;
}

export interface Event {
  title: string;
  slug: string;
  date: string;
  time: string;
  location: string;
  description: string;
  fullContent: string;
  image: StrapiMedia;
  category: 'festival' | 'panchayat' | 'health' | 'community';
  rsvpCount: number;
  isPast: boolean;
  organizer: string;
  contactPhone: string;
  seo?: SEOComponent;
}

export interface DirectoryEntry {
  name: string;
  nickname: string;
  category: 'doctor' | 'emergency' | 'shop' | 'villager';
  phone: string;
  description: string;
  photo: StrapiMedia;
  address: string;
  specialization: string;
  timings: string;
  isVerified: boolean;
  order: number;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  icon: 'shield' | 'ambulance' | 'fire' | 'building' | 'phone';
  description: string;
  isActive: boolean;
  order: number;
}

export interface Service {
  title: string;
  description: string;
  icon: 'seedling' | 'store' | 'coins' | 'sun-cloud' | 'truck' | 'tractor';
  slug: string;
  fullDescription: string;
  isActive: boolean;
  order: number;
}

export interface Farmer {
  name: string;
  crop: string;
  location: string;
  icon: 'wheat' | 'vegetables' | 'leaf' | 'grapes';
  rating: number;
  photo: StrapiMedia;
  phone: string;
  bio: string;
  isFeatured: boolean;
  farmSize: string;
  experience: string;
}

export interface PanchayatNotice {
  title: string;
  description: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
  fullContent: string;
  attachment: StrapiMedia;
  isActive: boolean;
  expiryDate: string;
}

export interface HealthTip {
  title: string;
  description: string;
  category: 'Health' | 'Education';
  icon: 'hospital' | 'book' | 'salad' | 'graduation' | 'lightbulb';
  fullContent: string;
  image: StrapiMedia;
  isActive: boolean;
  order: number;
}

export interface CropRate {
  crop: string;
  cropHindi: string;
  price: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  change: number;
  mandi: string;
  image: StrapiMedia;
  description: string;
  oldRates: OldRate[];
  lastUpdated: string;
}

export interface WeatherForecast {
  date: string;
  day: string;
  highTemp: number;
  lowTemp: number;
  condition: 'sunny' | 'cloudy' | 'partly-cloudy' | 'rainy' | 'stormy';
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  location: string;
  isToday: boolean;
}

export interface Festival {
  title: string;
  description: string;
  image: StrapiMedia;
  category: 'Festival' | 'Annual Event' | 'Community';
  month: string;
  fullContent: string;
  gallery: StrapiMedia;
  isActive: boolean;
}

export interface LiveStat {
  label: string;
  value: number;
  suffix: string;
  icon: 'users' | 'updates' | 'calendar' | 'store';
  order: number;
  isActive: boolean;
}

export interface Feature {
  title: string;
  description: string;
  icon: 'newspaper' | 'calendar' | 'phone-call' | 'cloud-sun';
  link: string;
  order: number;
  isActive: boolean;
}

// Components
export interface SEOComponent {
  metaTitle: string;
  metaDescription: string;
  ogImage: StrapiMedia;
  keywords: string;
}

export interface SocialLink {
  platform: 'facebook' | 'twitter' | 'instagram' | 'youtube' | 'whatsapp';
  url: string;
}

export interface OldRate {
  date: string;
  price: number;
}

// =============================================================================
// API FETCH HELPER
// =============================================================================

async function fetchAPI<T>(path: string, options: RequestInit = {}): Promise<T> {
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...(STRAPI_TOKEN && { Authorization: `Bearer ${STRAPI_TOKEN}` }),
    },
  };

  const mergedOptions = {
    ...defaultOptions,
    ...options,
    headers: { ...defaultOptions.headers, ...options.headers },
  };

  const res = await fetch(`${STRAPI_URL}/api${path}`, mergedOptions);

  if (!res.ok) {
    console.error(`Strapi API Error: ${res.status} ${res.statusText}`);
    throw new Error(`Failed to fetch ${path}: ${res.statusText}`);
  }

  return res.json();
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

export function getStrapiMediaUrl(media: StrapiMedia | null): string {
  if (!media?.data?.attributes?.url) return '';
  const url = media.data.attributes.url;
  return url.startsWith('/') ? `${STRAPI_URL}${url}` : url;
}

export function formatStrapiData<T>(response: StrapiResponse<StrapiData<T>[]>): (T & { id: number })[] {
  return response.data.map((item) => ({
    id: item.id,
    ...item.attributes,
  }));
}

export function formatStrapiSingleData<T>(response: StrapiResponse<StrapiData<T>>): T & { id: number } {
  return {
    id: response.data.id,
    ...response.data.attributes,
  };
}

// =============================================================================
// SINGLE TYPE API FUNCTIONS
// =============================================================================

export async function getHomepage() {
  const response = await fetchAPI<StrapiResponse<StrapiData<Homepage>>>('/homepage?populate=*');
  return formatStrapiSingleData(response);
}

export async function getVillageInfo() {
  const response = await fetchAPI<StrapiResponse<StrapiData<VillageInfo>>>('/village-info?populate=*');
  return formatStrapiSingleData(response);
}

export async function getSiteSettings() {
  const response = await fetchAPI<StrapiResponse<StrapiData<SiteSettings>>>('/site-setting?populate=*');
  return formatStrapiSingleData(response);
}

// =============================================================================
// NEWS API FUNCTIONS
// =============================================================================

export async function getNewsArticles(limit = 10, page = 1) {
  const response = await fetchAPI<StrapiResponse<StrapiData<NewsArticle>[]>>(
    `/news-articles?populate=*&sort=date:desc&pagination[page]=${page}&pagination[pageSize]=${limit}`
  );
  return {
    data: formatStrapiData(response),
    meta: response.meta,
  };
}

export async function getFeaturedNews(limit = 4) {
  const response = await fetchAPI<StrapiResponse<StrapiData<NewsArticle>[]>>(
    `/news-articles?populate=*&filters[isFeatured][$eq]=true&sort=date:desc&pagination[limit]=${limit}`
  );
  return formatStrapiData(response);
}

export async function getNewsBySlug(slug: string) {
  const response = await fetchAPI<StrapiResponse<StrapiData<NewsArticle>[]>>(
    `/news-articles?filters[slug][$eq]=${slug}&populate=*`
  );
  return response.data.length > 0 ? formatStrapiData(response)[0] : null;
}

export async function getNewsByCategory(category: string, limit = 10) {
  const response = await fetchAPI<StrapiResponse<StrapiData<NewsArticle>[]>>(
    `/news-articles?filters[category][$eq]=${category}&populate=*&sort=date:desc&pagination[limit]=${limit}`
  );
  return formatStrapiData(response);
}

// =============================================================================
// EVENTS API FUNCTIONS
// =============================================================================

export async function getUpcomingEvents(limit = 10) {
  const response = await fetchAPI<StrapiResponse<StrapiData<Event>[]>>(
    `/events?populate=*&filters[isPast][$eq]=false&sort=date:asc&pagination[limit]=${limit}`
  );
  return formatStrapiData(response);
}

export async function getPastEvents(limit = 10) {
  const response = await fetchAPI<StrapiResponse<StrapiData<Event>[]>>(
    `/events?populate=*&filters[isPast][$eq]=true&sort=date:desc&pagination[limit]=${limit}`
  );
  return formatStrapiData(response);
}

export async function getEventBySlug(slug: string) {
  const response = await fetchAPI<StrapiResponse<StrapiData<Event>[]>>(
    `/events?filters[slug][$eq]=${slug}&populate=*`
  );
  return response.data.length > 0 ? formatStrapiData(response)[0] : null;
}

export async function getEventsByCategory(category: string) {
  const response = await fetchAPI<StrapiResponse<StrapiData<Event>[]>>(
    `/events?filters[category][$eq]=${category}&populate=*&sort=date:asc`
  );
  return formatStrapiData(response);
}

// =============================================================================
// DIRECTORY API FUNCTIONS
// =============================================================================

export async function getDirectoryEntries() {
  const response = await fetchAPI<StrapiResponse<StrapiData<DirectoryEntry>[]>>(
    '/directory-entries?populate=*&sort=order:asc'
  );
  return formatStrapiData(response);
}

export async function getDirectoryByCategory(category: string) {
  const response = await fetchAPI<StrapiResponse<StrapiData<DirectoryEntry>[]>>(
    `/directory-entries?filters[category][$eq]=${category}&populate=*&sort=order:asc`
  );
  return formatStrapiData(response);
}

export async function getEmergencyContacts() {
  const response = await fetchAPI<StrapiResponse<StrapiData<EmergencyContact>[]>>(
    '/emergency-contacts?filters[isActive][$eq]=true&sort=order:asc'
  );
  return formatStrapiData(response);
}

// =============================================================================
// SERVICES & FARMERS API FUNCTIONS
// =============================================================================

export async function getServices() {
  const response = await fetchAPI<StrapiResponse<StrapiData<Service>[]>>(
    '/services?filters[isActive][$eq]=true&sort=order:asc&populate=*'
  );
  return formatStrapiData(response);
}

export async function getFeaturedFarmers(limit = 4) {
  const response = await fetchAPI<StrapiResponse<StrapiData<Farmer>[]>>(
    `/farmers?filters[isFeatured][$eq]=true&populate=*&sort=rating:desc&pagination[limit]=${limit}`
  );
  return formatStrapiData(response);
}

export async function getAllFarmers() {
  const response = await fetchAPI<StrapiResponse<StrapiData<Farmer>[]>>(
    '/farmers?populate=*&sort=name:asc'
  );
  return formatStrapiData(response);
}

// =============================================================================
// NOTICES & TIPS API FUNCTIONS
// =============================================================================

export async function getPanchayatNotices(limit = 4) {
  const response = await fetchAPI<StrapiResponse<StrapiData<PanchayatNotice>[]>>(
    `/panchayat-notices?filters[isActive][$eq]=true&sort=date:desc&populate=*&pagination[limit]=${limit}`
  );
  return formatStrapiData(response);
}

export async function getHealthTips() {
  const response = await fetchAPI<StrapiResponse<StrapiData<HealthTip>[]>>(
    '/health-tips?filters[isActive][$eq]=true&populate=*&sort=order:asc'
  );
  return formatStrapiData(response);
}

export async function getHealthTipsByCategory(category: 'Health' | 'Education') {
  const response = await fetchAPI<StrapiResponse<StrapiData<HealthTip>[]>>(
    `/health-tips?filters[category][$eq]=${category}&filters[isActive][$eq]=true&populate=*`
  );
  return formatStrapiData(response);
}

// =============================================================================
// WEATHER & MANDI API FUNCTIONS
// =============================================================================

export async function getCropRates() {
  const response = await fetchAPI<StrapiResponse<StrapiData<CropRate>[]>>(
    '/crop-rates?populate=*&sort=crop:asc'
  );
  return formatStrapiData(response);
}

export async function getCropRatesByMandi(mandi: string) {
  const response = await fetchAPI<StrapiResponse<StrapiData<CropRate>[]>>(
    `/crop-rates?filters[mandi][$eq]=${mandi}&populate=*`
  );
  return formatStrapiData(response);
}

export async function getWeatherForecast(days = 5) {
  const response = await fetchAPI<StrapiResponse<StrapiData<WeatherForecast>[]>>(
    `/weather-forecasts?sort=date:asc&pagination[limit]=${days}`
  );
  return formatStrapiData(response);
}

export async function getTodayWeather() {
  const response = await fetchAPI<StrapiResponse<StrapiData<WeatherForecast>[]>>(
    '/weather-forecasts?filters[isToday][$eq]=true'
  );
  return response.data.length > 0 ? formatStrapiData(response)[0] : null;
}

// =============================================================================
// CULTURE & STATS API FUNCTIONS
// =============================================================================

export async function getFestivals() {
  const response = await fetchAPI<StrapiResponse<StrapiData<Festival>[]>>(
    '/festivals?filters[isActive][$eq]=true&populate=*'
  );
  return formatStrapiData(response);
}

export async function getLiveStats() {
  const response = await fetchAPI<StrapiResponse<StrapiData<LiveStat>[]>>(
    '/live-stats?filters[isActive][$eq]=true&sort=order:asc'
  );
  return formatStrapiData(response);
}

export async function getFeatures() {
  const response = await fetchAPI<StrapiResponse<StrapiData<Feature>[]>>(
    '/features?filters[isActive][$eq]=true&sort=order:asc'
  );
  return formatStrapiData(response);
}
