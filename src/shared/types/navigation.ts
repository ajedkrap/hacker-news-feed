import { Article } from './article';

export type RootStackParamList = {
  ArticleList: undefined;
  ArticleDetail: { article: Article };
};
