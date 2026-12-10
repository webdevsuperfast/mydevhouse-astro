export const stripHtml = (html: string): string =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

export const wordCount = (text: string): number => (text ? text.split(/\s+/).length : 0);

/** Minimum words before a portfolio entry gets a case-study page instead of a thin page. */
export const CASE_STUDY_MIN_WORDS = 150;

export const caseStudyHref = (item: { slug: string; content: string | null }): string | undefined =>
  wordCount(stripHtml(item.content ?? '')) >= CASE_STUDY_MIN_WORDS ? `/work/${item.slug}/` : undefined;
