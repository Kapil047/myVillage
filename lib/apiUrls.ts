/* eslint-disable @typescript-eslint/no-explicit-any */
import { DESITURN_API } from "./apiLists";
import { POPULATE } from "./apiPopulateList";
import {
  DELETE_METHOD,
  GET_METHOD,
  POST_METHOD,
  fetchApiResponse,
} from "./fetchApiResponse";

/**
 * Fetches the list of tours for the home page.
 * @param query Optional query string for filtering.
 * @returns Promise resolving to the list of tours.
 */

export const getAllNewsArticles = async () => {
  return await fetchApiResponse(
    GET_METHOD,
    DESITURN_API.NEWS_ARTICLES + POPULATE.all
  );
};
export const getNewsArticlesBySlug = async (slug: string) => {
  return await fetchApiResponse(
    GET_METHOD,
    DESITURN_API.NEWS_ARTICLES + POPULATE.all + `&filters[slug][$eq]=${slug}`
  );
};
export const getAllEvents = async () => {
  return await fetchApiResponse(
    GET_METHOD,
    DESITURN_API.EVENTS + POPULATE.all
  );
};
export const getEventsBySlug = async (slug: string) => {
  return await fetchApiResponse(
    GET_METHOD,
    DESITURN_API.EVENTS + POPULATE.all + `&filters[slug][$eq]=${slug}`
  );
};