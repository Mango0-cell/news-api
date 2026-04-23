export interface ERArticle {
  uri: string;
  lang: string;
  isDuplicate: boolean;
  date: string;
  time: string;
  dateTime: string;
  dateTimePub: string;
  dataType: string;
  sim: number;
  url: string;
  title: string;
  body: string;
  source: ERSource;
  authors: ERAuthor[];
  image: string | null;
  eventUri: string | null;
  sentiment: number | null;
  wgt: number;
  relevance: number;
  concepts?: ERConcept[];
  categories?: ERCategory[];
}

export interface ERSource {
  uri: string;
  dataType: string;
  title: string;
}

export interface ERAuthor {
  uri: string;
  name: string;
  type: string;
  isAgency: boolean;
}

export interface ERConcept {
  uri: string;
  type: string;
  score: number;
  label: { eng: string };
}

export interface ERCategory {
  uri: string;
  label: string;
  wgt: number;
}

export interface EREvent {
  uri: string;
  title: Record<string, string>;
  summary: Record<string, string>;
  date: string;
  location: ERLocation | null;
  concepts: ERConcept[];
  categories: ERCategory[];
  articleCounts: Record<string, number>;
}

export interface ERLocation {
  type: string;
  label: Record<string, string>;
  country: Record<string, string>;
}

export interface ERArticlesResponse {
  articles: {
    results: ERArticle[];
    totalResults: number;
    page: number;
    count: number;
    pages: number;
  };
}

export interface EREventsResponse {
  events: {
    results: EREvent[];
    totalResults: number;
    page: number;
    count: number;
    pages: number;
  };
}

export interface ERArticleDetailResponse {
  [uri: string]: {
    info: ERArticle;
  };
}
