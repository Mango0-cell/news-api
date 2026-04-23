import { erClient } from './eventRegistry.service';
import { mapLanguage, mapCategory } from '../utils/mappings';
import { BreakingEvent } from '../types/api.types';
import { EREventsResponse, EREvent } from '../types/eventRegistry.types';

interface ListBreakingEventsParams {
  language: string;
  region?: string;
  category?: string;
  page: number;
  pageSize: number;
}

interface ListBreakingEventsResult {
  events: BreakingEvent[];
  page: number;
  pageSize: number;
  totalResults: number;
}

const transformEvent = (er: EREvent, language: string): BreakingEvent => {
  const lang = language || 'eng';
  return {
    id: er.uri,
    title: er.title[lang] || er.title.eng || Object.values(er.title)[0] || '',
    summary: er.summary[lang] || er.summary.eng || Object.values(er.summary)[0] || '',
    date: er.date,
    location: er.location
      ? er.location.label[lang] || er.location.label.eng || Object.values(er.location.label)[0] || null
      : null,
    articleCount: Object.values(er.articleCounts).reduce((sum, n) => sum + n, 0),
    categories: er.categories.map((c) => c.label),
    concepts: er.concepts.map((c) => c.label.eng),
  };
};

export const listBreakingEvents = async (params: ListBreakingEventsParams): Promise<ListBreakingEventsResult> => {
  const lang = mapLanguage(params.language);
  const erParams: Record<string, unknown> = {
    resultType: 'events',
    eventsPage: params.page,
    eventsCount: params.pageSize,
    lang,
    eventsSortBy: 'date',
  };

  if (params.region) erParams.locationUri = params.region;
  if (params.category) erParams.categoryUri = mapCategory(params.category);

  const data = await erClient.get<EREventsResponse>('/event/getEvents', erParams);

  return {
    events: data.events.results.map((e) => transformEvent(e, lang)),
    page: data.events.page,
    pageSize: data.events.count,
    totalResults: data.events.totalResults,
  };
};
