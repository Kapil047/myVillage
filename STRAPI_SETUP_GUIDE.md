# Strapi CMS Setup Guide for Smart Village Platform

This guide provides complete Strapi content type definitions, components, and API routes for your Smart Village Platform.

---

## 📦 Installation & Setup

```bash
# Create new Strapi project
npx create-strapi-app@latest smart-village-cms --quickstart

# Or with specific database
npx create-strapi-app@latest smart-village-cms --dbclient=postgres
```

After installation, access admin panel at: `http://localhost:1337/admin`

---

## 🏗️ Content Architecture Overview

### Single Types (Global Settings)

1. **Homepage** - Hero section, CTA banner content
2. **Village Info** - About village, stats, panchayat head
3. **Site Settings** - Logo, footer, contact info

### Collection Types

1. **News Articles**
2. **Events**
3. **Directory Entries**
4. **Emergency Contacts**
5. **Services**
6. **Farmers**
7. **Panchayat Notices**
8. **Health Education Tips**
9. **Crop Rates (Mandi)**
10. **Weather Forecasts**
11. **Festivals & Culture**
12. **Live Stats**
13. **Features**

### Components (Reusable)

1. **shared.hero-slide**
2. **shared.seo**
3. **shared.social-link**
4. **weather.old-rate**
5. **content.rich-text-block**

---

## 📋 SINGLE TYPES

### 1. Homepage (`api::homepage.homepage`)

**Admin Path:** Content-Type Builder → Create new single type → "Homepage"

| Field Name          | Field Type             | Options                |
| ------------------- | ---------------------- | ---------------------- |
| heroTitle           | Text                   | Required               |
| heroSubtitle        | Text                   | Required               |
| heroBadgeText       | Text                   |                        |
| heroButtonPrimary   | Text                   | Default: "Get Started" |
| heroButtonSecondary | Text                   | Default: "Learn More"  |
| heroSlides          | Component (repeatable) | shared.hero-slide      |
| ctaTitle            | Text                   | Required               |
| ctaDescription      | Text                   |                        |
| ctaButtonText       | Text                   | Default: "Get Started" |
| seo                 | Component              | shared.seo             |

**API Route:**

```
GET  /api/homepage?populate=*
```

---

### 2. Village Info (`api::village-info.village-info`)

| Field Name         | Field Type     | Options                        |
| ------------------ | -------------- | ------------------------------ |
| villageName        | Text           | Required, Default: "Sarangpur" |
| description        | Rich Text      | Required                       |
| population         | Text           | e.g., "2,500+"                 |
| area               | Text           | e.g., "1,200 acres"            |
| mainCrops          | Text           | e.g., "Wheat, Mustard, Rice"   |
| panchayatHeadName  | Text           | Required                       |
| panchayatHeadPhoto | Media (Single) |                                |
| mapEmbedUrl        | Text           | Google Maps embed URL          |
| address            | Text           | Full address                   |
| state              | Text           | Default: "Haryana"             |
| district           | Text           |                                |

**API Route:**

```
GET  /api/village-info?populate=*
```

---

### 3. Site Settings (`api::site-setting.site-setting`)

| Field Name        | Field Type             | Options                            |
| ----------------- | ---------------------- | ---------------------------------- |
| siteName          | Text                   | Required, Default: "Smart Village" |
| tagline           | Text                   |                                    |
| logo              | Media (Single)         |                                    |
| footerDescription | Text                   |                                    |
| copyrightText     | Text                   |                                    |
| socialLinks       | Component (repeatable) | shared.social-link                 |
| contactEmail      | Email                  |                                    |
| contactPhone      | Text                   |                                    |

**API Route:**

```
GET  /api/site-setting?populate=*
```

---

## 📚 COLLECTION TYPES

### 1. News Articles (`api::news-article.news-article`)

| Field Name  | Field Type     | Options                                                        |
| ----------- | -------------- | -------------------------------------------------------------- |
| title       | Text           | Required, Unique                                               |
| slug        | UID            | Target: title, Required                                        |
| description | Text           | Required, Max 300 chars                                        |
| content     | Rich Text      | Required                                                       |
| category    | Enumeration    | Values: Panchayat, Events, Farming, Schemes, Health, Education |
| date        | Date           | Required                                                       |
| image       | Media (Single) | Required                                                       |
| readTime    | Text           | e.g., "4 min read"                                             |
| isFeatured  | Boolean        | Default: false                                                 |
| publishedAt | DateTime       |                                                                |
| seo         | Component      | shared.seo                                                     |

**API Routes:**

```
GET    /api/news-articles                              # List all
GET    /api/news-articles?populate=*                   # With relations
GET    /api/news-articles/:id                          # Single by ID
GET    /api/news-articles?filters[slug][$eq]=my-slug   # By slug
GET    /api/news-articles?filters[category][$eq]=Panchayat  # By category
GET    /api/news-articles?filters[isFeatured][$eq]=true     # Featured only
GET    /api/news-articles?sort=date:desc&pagination[limit]=10  # Latest 10
POST   /api/news-articles                              # Create
PUT    /api/news-articles/:id                          # Update
DELETE /api/news-articles/:id                          # Delete
```

---

### 2. Events (`api::event.event`)

| Field Name   | Field Type     | Options                                        |
| ------------ | -------------- | ---------------------------------------------- |
| title        | Text           | Required                                       |
| slug         | UID            | Target: title, Required                        |
| date         | Date           | Required                                       |
| time         | Text           | e.g., "08:00 AM"                               |
| location     | Text           | Required                                       |
| description  | Text           | Required                                       |
| fullContent  | Rich Text      |                                                |
| image        | Media (Single) | Required                                       |
| category     | Enumeration    | Values: festival, panchayat, health, community |
| rsvpCount    | Integer        | Default: 0                                     |
| isPast       | Boolean        | Default: false                                 |
| organizer    | Text           |                                                |
| contactPhone | Text           |                                                |
| seo          | Component      | shared.seo                                     |

**API Routes:**

```
GET    /api/events                                     # List all
GET    /api/events?populate=*                          # With all relations
GET    /api/events?filters[slug][$eq]=event-slug       # By slug
GET    /api/events?filters[isPast][$eq]=false&sort=date:asc  # Upcoming
GET    /api/events?filters[isPast][$eq]=true&sort=date:desc  # Past events
GET    /api/events?filters[category][$eq]=festival     # By category
GET    /api/events?filters[date][$gte]=2026-01-01      # From date
POST   /api/events                                     # Create
PUT    /api/events/:id                                 # Update
PUT    /api/events/:id                                 # Update RSVP count
DELETE /api/events/:id                                 # Delete
```

---

### 3. Directory Entries (`api::directory-entry.directory-entry`)

| Field Name     | Field Type     | Options                                   |
| -------------- | -------------- | ----------------------------------------- |
| name           | Text           | Required                                  |
| nickname       | Text           |                                           |
| category       | Enumeration    | Values: doctor, emergency, shop, villager |
| phone          | Text           | Required                                  |
| description    | Text           |                                           |
| photo          | Media (Single) |                                           |
| address        | Text           |                                           |
| specialization | Text           | For doctors                               |
| timings        | Text           | e.g., "9 AM - 6 PM"                       |
| isVerified     | Boolean        | Default: false                            |
| order          | Integer        | For sorting                               |

**API Routes:**

```
GET    /api/directory-entries                          # List all
GET    /api/directory-entries?populate=*               # With photo
GET    /api/directory-entries?filters[category][$eq]=doctor  # By category
GET    /api/directory-entries?filters[isVerified][$eq]=true  # Verified only
GET    /api/directory-entries?sort=order:asc           # Sorted
GET    /api/directory-entries?filters[name][$containsi]=ram  # Search
POST   /api/directory-entries                          # Create
PUT    /api/directory-entries/:id                      # Update
DELETE /api/directory-entries/:id                      # Delete
```

---

### 4. Emergency Contacts (`api::emergency-contact.emergency-contact`)

| Field Name  | Field Type  | Options                                          |
| ----------- | ----------- | ------------------------------------------------ |
| name        | Text        | Required                                         |
| phone       | Text        | Required                                         |
| icon        | Enumeration | Values: shield, ambulance, fire, building, phone |
| description | Text        |                                                  |
| isActive    | Boolean     | Default: true                                    |
| order       | Integer     | For display order                                |

**API Routes:**

```
GET    /api/emergency-contacts                         # List all
GET    /api/emergency-contacts?filters[isActive][$eq]=true  # Active only
GET    /api/emergency-contacts?sort=order:asc          # Sorted
POST   /api/emergency-contacts                         # Create
PUT    /api/emergency-contacts/:id                     # Update
DELETE /api/emergency-contacts/:id                     # Delete
```

---

### 5. Services (`api::service.service`)

| Field Name      | Field Type  | Options                                                   |
| --------------- | ----------- | --------------------------------------------------------- |
| title           | Text        | Required                                                  |
| description     | Text        | Required                                                  |
| icon            | Enumeration | Values: seedling, store, coins, sun-cloud, truck, tractor |
| slug            | UID         | Target: title                                             |
| fullDescription | Rich Text   |                                                           |
| isActive        | Boolean     | Default: true                                             |
| order           | Integer     | For display order                                         |

**API Routes:**

```
GET    /api/services                                   # List all
GET    /api/services?filters[isActive][$eq]=true       # Active only
GET    /api/services?sort=order:asc                    # Sorted
GET    /api/services?filters[slug][$eq]=service-slug   # By slug
POST   /api/services                                   # Create
PUT    /api/services/:id                               # Update
DELETE /api/services/:id                               # Delete
```

---

### 6. Farmers (`api::farmer.farmer`)

| Field Name | Field Type     | Options                                 |
| ---------- | -------------- | --------------------------------------- |
| name       | Text           | Required                                |
| crop       | Text           | Required                                |
| location   | Text           | Required                                |
| icon       | Enumeration    | Values: wheat, vegetables, leaf, grapes |
| rating     | Decimal        | Min: 0, Max: 5                          |
| photo      | Media (Single) |                                         |
| phone      | Text           |                                         |
| bio        | Text           |                                         |
| isFeatured | Boolean        | Default: false                          |
| farmSize   | Text           | e.g., "5 acres"                         |
| experience | Text           | e.g., "15 years"                        |

**API Routes:**

```
GET    /api/farmers                                    # List all
GET    /api/farmers?populate=*                         # With photo
GET    /api/farmers?filters[isFeatured][$eq]=true      # Featured only
GET    /api/farmers?sort=rating:desc                   # By rating
GET    /api/farmers?filters[crop][$containsi]=rice     # By crop
POST   /api/farmers                                    # Create
PUT    /api/farmers/:id                                # Update
DELETE /api/farmers/:id                                # Delete
```

---

### 7. Panchayat Notices (`api::panchayat-notice.panchayat-notice`)

| Field Name  | Field Type     | Options                   |
| ----------- | -------------- | ------------------------- |
| title       | Text           | Required                  |
| description | Text           | Required                  |
| date        | Date           | Required                  |
| priority    | Enumeration    | Values: high, medium, low |
| fullContent | Rich Text      |                           |
| attachment  | Media (Single) | PDF/Document              |
| isActive    | Boolean        | Default: true             |
| expiryDate  | Date           |                           |

**API Routes:**

```
GET    /api/panchayat-notices                          # List all
GET    /api/panchayat-notices?populate=*               # With attachment
GET    /api/panchayat-notices?filters[priority][$eq]=high  # High priority
GET    /api/panchayat-notices?filters[isActive][$eq]=true  # Active only
GET    /api/panchayat-notices?sort=date:desc           # Latest first
GET    /api/panchayat-notices?filters[expiryDate][$gte]=2026-01-16  # Not expired
POST   /api/panchayat-notices                          # Create
PUT    /api/panchayat-notices/:id                      # Update
DELETE /api/panchayat-notices/:id                      # Delete
```

---

### 8. Health Education Tips (`api::health-tip.health-tip`)

| Field Name  | Field Type     | Options                                              |
| ----------- | -------------- | ---------------------------------------------------- |
| title       | Text           | Required                                             |
| description | Text           | Required                                             |
| category    | Enumeration    | Values: Health, Education                            |
| icon        | Enumeration    | Values: hospital, book, salad, graduation, lightbulb |
| fullContent | Rich Text      |                                                      |
| image       | Media (Single) |                                                      |
| isActive    | Boolean        | Default: true                                        |
| order       | Integer        |                                                      |

**API Routes:**

```
GET    /api/health-tips                                # List all
GET    /api/health-tips?populate=*                     # With image
GET    /api/health-tips?filters[category][$eq]=Health  # Health tips
GET    /api/health-tips?filters[category][$eq]=Education  # Education tips
GET    /api/health-tips?filters[isActive][$eq]=true    # Active only
POST   /api/health-tips                                # Create
PUT    /api/health-tips/:id                            # Update
DELETE /api/health-tips/:id                            # Delete
```

---

### 9. Crop Rates / Mandi Prices (`api::crop-rate.crop-rate`)

| Field Name  | Field Type             | Options                  |
| ----------- | ---------------------- | ------------------------ |
| crop        | Text                   | Required                 |
| cropHindi   | Text                   | Hindi name               |
| price       | Integer                | Required (in ₹)          |
| unit        | Text                   | Default: "quintal"       |
| trend       | Enumeration            | Values: up, down, stable |
| change      | Integer                | Price change amount      |
| mandi       | Text                   | Required                 |
| image       | Media (Single)         |                          |
| description | Text                   |                          |
| oldRates    | Component (repeatable) | weather.old-rate         |
| lastUpdated | DateTime               |                          |

**API Routes:**

```
GET    /api/crop-rates                                 # List all
GET    /api/crop-rates?populate=*                      # With oldRates & image
GET    /api/crop-rates?filters[mandi][$eq]=Karnal      # By mandi
GET    /api/crop-rates?filters[trend][$eq]=up          # Trending up
GET    /api/crop-rates?sort=price:desc                 # By price
GET    /api/crop-rates?filters[crop][$containsi]=wheat # Search crop
POST   /api/crop-rates                                 # Create
PUT    /api/crop-rates/:id                             # Update
DELETE /api/crop-rates/:id                             # Delete
```

---

### 10. Weather Forecasts (`api::weather-forecast.weather-forecast`)

| Field Name | Field Type  | Options                                             |
| ---------- | ----------- | --------------------------------------------------- |
| date       | Date        | Required, Unique                                    |
| day        | Text        | e.g., "Monday"                                      |
| highTemp   | Integer     | Required                                            |
| lowTemp    | Integer     | Required                                            |
| condition  | Enumeration | Values: sunny, cloudy, partly-cloudy, rainy, stormy |
| humidity   | Integer     | Percentage                                          |
| windSpeed  | Integer     | km/h                                                |
| feelsLike  | Integer     |                                                     |
| location   | Text        | Default: "Sarangpur, Haryana"                       |
| isToday    | Boolean     | Default: false                                      |

**API Routes:**

```
GET    /api/weather-forecasts                          # List all
GET    /api/weather-forecasts?filters[isToday][$eq]=true  # Today's weather
GET    /api/weather-forecasts?sort=date:asc&pagination[limit]=5  # 5-day forecast
GET    /api/weather-forecasts?filters[date][$eq]=2026-01-16  # Specific date
POST   /api/weather-forecasts                          # Create
PUT    /api/weather-forecasts/:id                      # Update
DELETE /api/weather-forecasts/:id                      # Delete
```

---

### 11. Festivals & Culture (`api::festival.festival`)

| Field Name  | Field Type       | Options                                   |
| ----------- | ---------------- | ----------------------------------------- |
| title       | Text             | Required                                  |
| description | Text             | Required                                  |
| image       | Media (Single)   | Required                                  |
| category    | Enumeration      | Values: Festival, Annual Event, Community |
| month       | Enumeration      | Values: January, February, ... December   |
| fullContent | Rich Text        |                                           |
| gallery     | Media (Multiple) |                                           |
| isActive    | Boolean          | Default: true                             |

**API Routes:**

```
GET    /api/festivals                                  # List all
GET    /api/festivals?populate=*                       # With images
GET    /api/festivals?filters[category][$eq]=Festival  # Festivals only
GET    /api/festivals?filters[month][$eq]=March        # By month
POST   /api/festivals                                  # Create
PUT    /api/festivals/:id                              # Update
DELETE /api/festivals/:id                              # Delete
```

---

### 12. Live Stats (`api::live-stat.live-stat`)

| Field Name | Field Type  | Options                                 |
| ---------- | ----------- | --------------------------------------- |
| label      | Text        | Required                                |
| value      | Integer     | Required                                |
| suffix     | Text        | e.g., "+"                               |
| icon       | Enumeration | Values: users, updates, calendar, store |
| order      | Integer     | For display order                       |
| isActive   | Boolean     | Default: true                           |

**API Routes:**

```
GET    /api/live-stats                                 # List all
GET    /api/live-stats?filters[isActive][$eq]=true&sort=order:asc  # Active, sorted
POST   /api/live-stats                                 # Create
PUT    /api/live-stats/:id                             # Update
DELETE /api/live-stats/:id                             # Delete
```

---

### 13. Features (`api::feature.feature`)

| Field Name  | Field Type  | Options                                            |
| ----------- | ----------- | -------------------------------------------------- |
| title       | Text        | Required                                           |
| description | Text        | Required                                           |
| icon        | Enumeration | Values: newspaper, calendar, phone-call, cloud-sun |
| link        | Text        | URL path                                           |
| order       | Integer     |                                                    |
| isActive    | Boolean     | Default: true                                      |

**API Routes:**

```
GET    /api/features                                   # List all
GET    /api/features?filters[isActive][$eq]=true&sort=order:asc  # Active, sorted
POST   /api/features                                   # Create
PUT    /api/features/:id                               # Update
DELETE /api/features/:id                               # Delete
```

---

## 🧩 COMPONENTS

### 1. shared.hero-slide

**Path:** `src/components/shared/hero-slide.json`

| Field Name | Field Type     | Options  |
| ---------- | -------------- | -------- |
| image      | Media (Single) | Required |
| alt        | Text           | Required |

---

### 2. shared.seo

**Path:** `src/components/shared/seo.json`

| Field Name      | Field Type     | Options         |
| --------------- | -------------- | --------------- |
| metaTitle       | Text           | Max 60 chars    |
| metaDescription | Text           | Max 160 chars   |
| ogImage         | Media (Single) |                 |
| keywords        | Text           | Comma separated |

---

### 3. shared.social-link

**Path:** `src/components/shared/social-link.json`

| Field Name | Field Type  | Options                                                 |
| ---------- | ----------- | ------------------------------------------------------- |
| platform   | Enumeration | Values: facebook, twitter, instagram, youtube, whatsapp |
| url        | Text        | Required                                                |

---

### 4. weather.old-rate

**Path:** `src/components/weather/old-rate.json`

| Field Name | Field Type | Options                  |
| ---------- | ---------- | ------------------------ |
| date       | Text       | Required, e.g., "15 Jan" |
| price      | Integer    | Required                 |

---

## 🔐 API Permissions Setup

Go to **Settings → Users & Permissions → Roles → Public**

Enable these permissions for public access:

| Content Type       | find | findOne |
| ------------------ | ---- | ------- |
| Homepage           | ✅   | ✅      |
| Village Info       | ✅   | ✅      |
| Site Settings      | ✅   | ✅      |
| News Articles      | ✅   | ✅      |
| Events             | ✅   | ✅      |
| Directory Entries  | ✅   | ✅      |
| Emergency Contacts | ✅   | ✅      |
| Services           | ✅   | ✅      |
| Farmers            | ✅   | ✅      |
| Panchayat Notices  | ✅   | ✅      |
| Health Tips        | ✅   | ✅      |
| Crop Rates         | ✅   | ✅      |
| Weather Forecasts  | ✅   | ✅      |
| Festivals          | ✅   | ✅      |
| Live Stats         | ✅   | ✅      |
| Features           | ✅   | ✅      |

---

## 🌐 Complete API Endpoints Reference

### Base URL

```
http://localhost:1337/api
```

### Single Types

```
GET /api/homepage?populate=*
GET /api/village-info?populate=*
GET /api/site-setting?populate=*
```

### Collection Types - Full CRUD

```
# News
GET    /api/news-articles?populate=*&sort=date:desc&pagination[limit]=10
GET    /api/news-articles?filters[slug][$eq]={slug}&populate=*
GET    /api/news-articles?filters[category][$eq]={category}&populate=*
GET    /api/news-articles?filters[isFeatured][$eq]=true&populate=*

# Events
GET    /api/events?populate=*&filters[isPast][$eq]=false&sort=date:asc
GET    /api/events?filters[slug][$eq]={slug}&populate=*
GET    /api/events?filters[category][$eq]={category}&populate=*

# Directory
GET    /api/directory-entries?populate=*&sort=order:asc
GET    /api/directory-entries?filters[category][$eq]={category}&populate=*

# Emergency Contacts
GET    /api/emergency-contacts?filters[isActive][$eq]=true&sort=order:asc

# Services
GET    /api/services?filters[isActive][$eq]=true&sort=order:asc&populate=*

# Farmers
GET    /api/farmers?filters[isFeatured][$eq]=true&populate=*&sort=rating:desc

# Notices
GET    /api/panchayat-notices?filters[isActive][$eq]=true&sort=date:desc&populate=*

# Health Tips
GET    /api/health-tips?filters[isActive][$eq]=true&populate=*

# Crop Rates
GET    /api/crop-rates?populate=*&sort=crop:asc

# Weather
GET    /api/weather-forecasts?sort=date:asc&pagination[limit]=5

# Festivals
GET    /api/festivals?filters[isActive][$eq]=true&populate=*

# Stats
GET    /api/live-stats?filters[isActive][$eq]=true&sort=order:asc

# Features
GET    /api/features?filters[isActive][$eq]=true&sort=order:asc
```

---

## 📱 Query Parameters Cheatsheet

### Filtering

```
?filters[field][$eq]=value        # Equal
?filters[field][$ne]=value        # Not equal
?filters[field][$lt]=value        # Less than
?filters[field][$lte]=value       # Less than or equal
?filters[field][$gt]=value        # Greater than
?filters[field][$gte]=value       # Greater than or equal
?filters[field][$containsi]=value # Contains (case insensitive)
?filters[field][$in][0]=a&filters[field][$in][1]=b  # In array
```

### Sorting

```
?sort=field:asc                   # Ascending
?sort=field:desc                  # Descending
?sort[0]=field1:asc&sort[1]=field2:desc  # Multiple
```

### Pagination

```
?pagination[page]=1&pagination[pageSize]=10
?pagination[start]=0&pagination[limit]=10
```

### Population (Relations)

```
?populate=*                       # All relations
?populate[0]=image&populate[1]=seo  # Specific relations
?populate[image][fields][0]=url   # Specific fields
```

---

## 🔧 Next.js Integration Example

Create `lib/strapi.ts`:

```typescript
const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export async function fetchAPI(path: string, options = {}) {
  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const mergedOptions = { ...defaultOptions, ...options };
  const res = await fetch(`${STRAPI_URL}/api${path}`, mergedOptions);

  if (!res.ok) {
    throw new Error(`Failed to fetch ${path}`);
  }

  const data = await res.json();
  return data;
}

// Example usage functions
export async function getHomepage() {
  return fetchAPI("/homepage?populate=*");
}

export async function getNewsArticles(limit = 10) {
  return fetchAPI(
    `/news-articles?populate=*&sort=date:desc&pagination[limit]=${limit}`,
  );
}

export async function getNewsBySlug(slug: string) {
  return fetchAPI(`/news-articles?filters[slug][$eq]=${slug}&populate=*`);
}

export async function getUpcomingEvents() {
  return fetchAPI(
    "/events?populate=*&filters[isPast][$eq]=false&sort=date:asc",
  );
}

export async function getDirectoryByCategory(category: string) {
  return fetchAPI(
    `/directory-entries?filters[category][$eq]=${category}&populate=*`,
  );
}

export async function getCropRates() {
  return fetchAPI("/crop-rates?populate=*");
}

export async function getWeatherForecast() {
  return fetchAPI("/weather-forecasts?sort=date:asc&pagination[limit]=5");
}
```

---

## 📁 Environment Variables

Add to `.env.local`:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your-api-token-here
```

---

## 🚀 Quick Start Commands

```bash
# Start Strapi development server
cd smart-village-cms
npm run develop

# Build for production
npm run build

# Start production server
npm run start
```

---

This guide covers all the content types needed for your Smart Village Platform. Create each content type in Strapi's Content-Type Builder, then populate with your data!
