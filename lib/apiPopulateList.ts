import { getPopulateQuery } from "./globalFunctions";

export const POPULATE = {
  all: "?populate=*",
  newsArticles: getPopulateQuery([
    "title",
    "slug",
    "description",
    "content",
    "category",
    "date",
    "image",
    "readTime",
    "isFeatured",
    "seo"
  ]),
  events: getPopulateQuery([
    "title",
    'slug',
    'date',
    'time',
    'location',
    'description',
    'fullContent',
    'image',
    'rsvpCount',
    'isPast',
    'organizer',
    'contactPhone',
    'seo'
  ])
};
