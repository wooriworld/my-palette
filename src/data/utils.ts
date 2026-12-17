import type { PaletteRecord } from './records';

export const yearOf = (item: PaletteRecord) => item.date.slice(0, 4);

/** Sortable number for partial dates (`2025`, `2025-07`, `2025-07-13`) */
export function dateKey(date: string): number {
  const [y = 0, m = 1, d = 1] = date.split('-').map(Number);
  return y * 10000 + m * 100 + d;
}

export type SortBy = 'rating' | 'date';

export function compareRecords(
  a: PaletteRecord,
  b: PaletteRecord,
  sortBy: SortBy,
  descending: boolean,
): number {
  // 예정 항목은 정렬과 상관없이 항상 맨 위
  if (Boolean(a.planned) !== Boolean(b.planned)) return a.planned ? -1 : 1;
  if (sortBy === 'rating' && (a.rating == null || b.rating == null)) {
    if (a.rating == null && b.rating == null) return dateKey(b.date) - dateKey(a.date);
    return a.rating == null ? 1 : -1;
  }
  const diff =
    sortBy === 'date' ? dateKey(a.date) - dateKey(b.date) : (a.rating ?? 0) - (b.rating ?? 0);
  if (diff !== 0) return descending ? -diff : diff;
  // 별점이 같으면 추천 항목 먼저, 그다음 최신 날짜순
  if (sortBy === 'rating') {
    if (Boolean(a.rec) !== Boolean(b.rec)) return a.rec ? -1 : 1;
    return dateKey(b.date) - dateKey(a.date);
  }
  return 0;
}

export function matchesQuery(item: PaletteRecord, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [item.title, item.note, item.tag ?? '', item.date, item.category]
    .join(' ')
    .toLowerCase()
    .includes(q);
}
