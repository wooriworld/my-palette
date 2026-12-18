export const categories = [
  '영화',
  '시리즈',
  '콘서트',
  '전시',
  '책',
  '식당',
  '여행',
  '배움',
] as const;

export type Category = (typeof categories)[number];

/** Categories whose summary card shows top tags instead of top recommendations */
export const TAG_CATEGORIES: readonly Category[] = ['콘서트', '전시', '여행', '배움'];

export interface CategoryColors {
  /** 파스텔 포인트 (점·아이콘 배경) */
  color: string;
  /** 같은 색조의 진한 글자색 */
  ink: string;
  /** 추천 아이콘용 중간 톤 */
  accent: string;
  /** 별점 그라데이션용 선명한 색 */
  vivid: string;
  /** 연한 배경 */
  soft: string;
  /** 연한 테두리 */
  border: string;
}

// 무지개 7색 (빨·주·노·초·파·남·보) + 배움(웜 브라운), 따뜻한 파스텔 톤
export const categoryColors: Record<Category, CategoryColors> = {
  영화: {
    color: '#EE9FA0',
    ink: '#854A4C',
    accent: '#C34F51',
    vivid: '#DA4053',
    soft: '#FEEFEF',
    border: '#FACECE',
  },
  시리즈: {
    color: '#F0B283',
    ink: '#7F512D',
    accent: '#CB7229',
    vivid: '#DB7206',
    soft: '#FEF1E7',
    border: '#F5D3BB',
  },
  콘서트: {
    color: '#EBD78E',
    ink: '#6C5D22',
    accent: '#BB9B2A',
    vivid: '#C39806',
    soft: '#F8F4E3',
    border: '#E5DBB6',
  },
  전시: {
    color: '#A1CC98',
    ink: '#44693C',
    accent: '#57914A',
    vivid: '#029B29',
    soft: '#ECF7E9',
    border: '#CAE3C4',
  },
  책: {
    color: '#82C6DC',
    ink: '#17687D',
    accent: '#0A87AA',
    vivid: '#058EAF',
    soft: '#E4F7FE',
    border: '#B7E3F2',
  },
  식당: {
    color: '#B2B1E6',
    ink: '#595789',
    accent: '#6A6AB8',
    vivid: '#6E6BED',
    soft: '#F2F2FE',
    border: '#D7D7FB',
  },
  여행: {
    color: '#E0A5CC',
    ink: '#7C4B6C',
    accent: '#AC5892',
    vivid: '#C547A3',
    soft: '#FEEEF8',
    border: '#F3CEE5',
  },
  배움: {
    color: '#C9B29B',
    ink: '#5E4A38',
    accent: '#8F6C4E',
    vivid: '#A0683A',
    soft: '#F8F2EC',
    border: '#E6D8CA',
  },
};

/** CSS custom properties consumed by the `.c-*` helper classes in app.scss */
export function categoryVars(category: Category): Record<string, string> {
  const m = categoryColors[category];
  return {
    '--c': m.color,
    '--c-ink': m.ink,
    '--c-accent': m.accent,
    '--c-vivid': m.vivid,
    '--c-soft': m.soft,
    '--c-border': m.border,
  };
}
