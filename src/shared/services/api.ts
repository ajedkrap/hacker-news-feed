import { HackerNewsItem, Article } from '../types/article';

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';
const TOP_STORIES_COUNT = 20;

const fetchTopStoryIds = async (): Promise<number[]> => {
  const response = await fetch(`${BASE_URL}/topstories.json`);
  if (!response.ok) {
    throw new Error(`Failed to fetch top stories: ${response.status}`);
  }
  const ids: number[] = await response.json();
  return ids.slice(0, TOP_STORIES_COUNT);
};

const fetchItem = async (id: number): Promise<HackerNewsItem> => {
  const response = await fetch(`${BASE_URL}/item/${id}.json`);
  if (!response.ok) {
    throw new Error(`Failed to fetch item ${id}: ${response.status}`);
  }
  return response.json();
};

export const parseDomain = (url: string): string => {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return 'unknown';
  }
};

const toArticle = (item: HackerNewsItem): Article => ({
  id: item.id,
  title: item.title,
  url: item.url!,           
  author: item.by,
  score: item.score,
  time: item.time,
  domain: parseDomain(item.url!),
});

// Main function: fetch top stories, filter, transform
export const fetchArticles = async (): Promise<Article[]> => {
  const ids = await fetchTopStoryIds();
  const items = await Promise.all(ids.map(fetchItem));

  return items
    .filter((item) => item.type === 'story' && item.url)
    .map(toArticle);
};
