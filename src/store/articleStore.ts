import { create } from 'zustand';
import { Article, SortOption } from '../shared/types/article';

interface ArticleState {
  articles: Article[];
  sortOption: SortOption;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;

  setArticles: (articles: Article[]) => void;
  setSortOption: (option: SortOption) => void;
  setLoading: (loading: boolean) => void;
  setRefreshing: (refreshing: boolean) => void;
  setError: (error: string | null) => void;
}

export const useArticleStore = create<ArticleState>((set) => ({
  articles: [],
  sortOption: 'score',    
  isLoading: false,
  isRefreshing: false,
  error: null,

  setArticles: (articles) => set({ articles }),
  setSortOption: (sortOption) => set({ sortOption }),
  setLoading: (isLoading) => set({ isLoading }),
  setRefreshing: (isRefreshing) => set({ isRefreshing }),
  setError: (error) => set({ error }),
}));
