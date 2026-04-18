import { Article } from './article';

export type RootStackParamList = {
  ArticleList: undefined;
  ArticleDetail: { article: Article };
};

export type FeedStackParamList = {
  ArticleList: undefined;
  ArticleDetail: { article: Article };
};

export type BookmarkStackParamList = {
  BookmarkList: undefined;
  ArticleDetail: { article: Article };
};

export type TabParamList = {
  FeedTab: undefined;
  BookmarksTab: undefined;
};
