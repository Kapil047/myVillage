 
import { allNewsItems, getNewsBySlug } from "@/app/helper/newsData";
import { DESITURN_API } from "./apiLists";
import { POPULATE } from "./apiPopulateList";
import {
  DELETE_METHOD,
  GET_METHOD,
  POST_METHOD,
  fetchApiResponse,
} from "./fetchApiResponse";

 

export const getAllNewsArticles = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Strapi format mein return karo
  return {
    data: allNewsItems.map(item => ({
      id: item.id,
      attributes: {
        title: item.title,
        slug: item.slug,
        description: item.description,
        content: item.content.map((text: string) => ({
          children: [{ text }]
        })),
        category: item.category,
        date: item.date,
        image: {
          data: {
            attributes: {
              url: item.image
            }
          }
        },
        readTime: item.readTime,
        isFeatured: item.id <= 2, // Pehle 2 featured hain
        seo: {
          metaTitle: item.title,
          metaDescription: item.description
        }
      }
    })),
    meta: {
      pagination: {
        page: 1,
        pageSize: 10,
        pageCount: 1,
        total: allNewsItems.length
      }
    }
  };
};

export const getNewsArticlesBySlug = async (slug: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const news = getNewsBySlug(slug);
  
  if (!news) {
    return { data: [] };
  }
   
  return {
    data: [{
      id: news.id,
      attributes: {
        title: news.title,
        slug: news.slug,
        description: news.description,
        content: news.content.map((text: string) => ({
          children: [{ text }]
        })),
        category: news.category,
        date: news.date,
        image: {
          data: {
            attributes: {
              url: news.image
            }
          }
        },
        readTime: news.readTime,
        isFeatured: news.id <= 2,
        seo: {
          metaTitle: news.title,
          metaDescription: news.description
        }
      }
    }]
  };
};

// Events ke liye bhi dummy data (empty array return karo)
export const getAllEvents = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return { data: [] };
};

export const getEventsBySlug = async (slug: string) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return { data: [] };
};



// ============================================
// JAB STRAPI READY HO - TOH YEH UNCOMMENT KARO
// ============================================

// export const getAllNewsArticles = async () => {
//   return await fetchApiResponse(
//     GET_METHOD,
//     DESITURN_API.NEWS_ARTICLES + POPULATE.all
//   );
// };

// export const getNewsArticlesBySlug = async (slug: string) => {
//   return await fetchApiResponse(
//     GET_METHOD,
//     DESITURN_API.NEWS_ARTICLES + POPULATE.all + `&filters[slug][$eq]=${slug}`
//   );
// };

// export const getAllEvents = async () => {
//   return await fetchApiResponse(
//     GET_METHOD,
//     DESITURN_API.EVENTS + POPULATE.all
//   );
// };

// export const getEventsBySlug = async (slug: string) => {
//   return await fetchApiResponse(
//     GET_METHOD,
//     DESITURN_API.EVENTS + POPULATE.all + `&filters[slug][$eq]=${slug}`
//   );
// };