import { erClient } from './eventRegistry.service';
import { mapLanguage, mapCategory } from '../utils/mappings';
import { Article } from '../types/api.types';
import { ERArticlesResponse, ERArticleDetailResponse, ERArticle } from '../types/eventRegistry.types';

interface ListArticlesParams {
  query?: string;
  category?: string;
  language: string;
  page: number;
  pageSize: number;
  fromDate?: string;
  toDate?: string;
}

interface ListArticlesResult {
  articles: Article[];
  page: number;
  pageSize: number;
  totalResults: number;
}

const transformArticle = (er: ERArticle): Article => ({
  id: er.uri,
  title: er.title,
  body: er.body,
  url: er.url,
  image: er.image,
  publishedAt: er.dateTimePub,
  language: er.lang,
  sentiment: er.sentiment,
  source: {
    name: er.source.title,
    uri: er.source.uri,
  },
  authors: er.authors?.map((a) => a.name) || [],
  categories: er.categories?.map((c) => c.label),
  concepts: er.concepts?.map((c) => c.label.eng),
});

export const listArticles = async (params: ListArticlesParams): Promise<ListArticlesResult> => {
  const erParams: Record<string, unknown> = {
    resultType: 'articles',
    articlesPage: params.page,
    articlesCount: params.pageSize,
    lang: mapLanguage(params.language),
    articleBodyLen: -1,
  };

  if (params.query) erParams.keyword = params.query;
  if (params.category) erParams.categoryUri = mapCategory(params.category);
  if (params.fromDate) erParams.dateStart = params.fromDate;
  if (params.toDate) erParams.dateEnd = params.toDate;

  const data = await erClient.get<ERArticlesResponse>('/article/getArticles', erParams);

  return {
    articles: data.articles.results.map(transformArticle),
    page: data.articles.page,
    pageSize: data.articles.count,
    totalResults: data.articles.totalResults,
  };
};

export const getArticleDetails = async (id: string): Promise<Article | null> => {
  const data = await erClient.get<ERArticleDetailResponse>('/article/getArticle', {
    articleUri: id,
    includeArticleConcepts: true,
    includeArticleCategories: true,
    includeArticleImage: true,
    includeSourceTitle: true,
  });

  const entry = data[id];
  if (!entry?.info) return null;

  return transformArticle(entry.info);
};
