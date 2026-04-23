const LANG_MAP: Record<string, string> = {
  en: 'eng', es: 'spa', fr: 'fra', de: 'deu',
  pt: 'por', it: 'ita', zh: 'zho', ar: 'ara',
  ja: 'jpn', ko: 'kor', ru: 'rus', nl: 'nld',
  sv: 'swe', no: 'nor', da: 'dan', fi: 'fin',
  pl: 'pol', tr: 'tur', hi: 'hin', th: 'tha',
};

const CATEGORY_MAP: Record<string, string> = {
  business: 'news/Business',
  technology: 'news/Technology',
  sports: 'news/Sports',
  health: 'news/Health',
  science: 'news/Science',
  entertainment: 'news/Arts_and_Entertainment',
  politics: 'news/Politics',
  environment: 'news/Environment',
};

export const mapLanguage = (iso2: string): string => LANG_MAP[iso2] || 'eng';
export const mapCategory = (cat: string): string | undefined => CATEGORY_MAP[cat];
