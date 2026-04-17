import { useCallback } from 'react';
import { useArticleStore } from '../../../store/articleStore';
import { fetchArticles } from '../../../shared/services/api';

export const useArticles = () => {
  const {
    articles,
    sortOption,
    isLoading,
    isRefreshing,
    error,
    setArticles,
    setSortOption,
    setLoading,
    setRefreshing,
    setError,
  } = useArticleStore();

  const loadArticles = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchArticles();
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load articles');
    } finally {
      setLoading(false);
    }
  }, [setArticles, setLoading, setError]);

  const refreshArticles = useCallback(async () => {
    try {
      setRefreshing(true);
      setError(null);
      const data = await fetchArticles();
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh articles');
    } finally {
      setRefreshing(false);
    }
  }, [setArticles, setRefreshing, setError]);

  const sortedArticles = [...articles].sort((a, b) => {
    if (sortOption === 'score') return b.score - a.score;
    return b.time - a.time;
  });

  return {
    articles: sortedArticles,
    sortOption,
    isLoading,
    isRefreshing,
    error,
    loadArticles,
    refreshArticles,
    setSortOption,
  };
};
