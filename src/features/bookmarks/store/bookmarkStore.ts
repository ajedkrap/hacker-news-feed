import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Article } from '../../../shared/types/article';

interface BookmarkState {
  bookmarks: Article[];

  addBookmark: (article: Article) => void;
  removeBookmark: (articleId: number) => void;
  isBookmarked: (articleId: number) => boolean;
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],

      addBookmark: (article) =>
        set((state) => ({
          bookmarks: [...state.bookmarks, article],
        })),

      removeBookmark: (articleId) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => b.id !== articleId),
        })),

      isBookmarked: (articleId) =>
        get().bookmarks.some((b) => b.id === articleId),
    }),
    {
      name: 'bookmark-storage',           
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
