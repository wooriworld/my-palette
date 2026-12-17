import { categories, type Category } from './categories';
import type { PaletteRecord } from './records';

/** 구글 시트 "웹에 게시" CSV 링크 */
export const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTqx-e5qhzD--2gkeepEaYkswyPMbBm4MfPDUr2uRuCjGLCRcPrpzkClhqLqnnunasPjhCpj06mddBf/pub?gid=0&single=true&output=csv';

/** RFC 4180 CSV → 행 배열 (따옴표 안의 쉼표·줄바꿈·"" 이스케이프 처리) */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

/** 시트 헤더 이름 (앞부분만 맞으면 됨, 예: `평가 (5점 만점)`) */
const COLUMNS = {
  category: '구분',
  title: '제목',
  date: '날짜',
  note: '비고',
  rating: '평가',
  rec: '추천',
} as const;

type Column = keyof typeof COLUMNS;

/** `26-10-13`, `26-10`, `2026`, `2026.10.13` → `YYYY`, `YYYY-MM`, `YYYY-MM-DD` */
export function normalizeDate(raw: string): string | null {
  const m = raw
    .trim()
    .replace(/\s*[./]\s*/g, '-')
    .replace(/-$/, '')
    .match(/^(\d{2}|\d{4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?$/);
  if (!m) return null;
  const [, y, mo, d] = m;
  if (y!.length === 2 && !mo) return null; // `26` 단독은 연도로 보지 않음
  const year = y!.length === 2 ? `20${y}` : y!;
  return [year, mo, d]
    .filter((x): x is string => Boolean(x))
    .map((x, i) => (i === 0 ? x : x.padStart(2, '0')))
    .join('-');
}

export interface SheetParseResult {
  records: PaletteRecord[];
  /** 건너뛴 행 설명 (시트 행 번호 포함) */
  warnings: string[];
}

export function parseSheet(text: string): SheetParseResult {
  const rows = parseCsv(text);
  const headerIndex = rows.findIndex((r) => r.some((c) => c.trim() === COLUMNS.category));
  if (headerIndex < 0) throw new Error(`시트에서 '${COLUMNS.category}' 헤더를 찾지 못했습니다.`);

  const header = rows[headerIndex]!.map((c) => c.trim());
  const col = {} as Record<Column, number>;
  for (const key of Object.keys(COLUMNS) as Column[]) {
    const idx = header.findIndex((h) => h.startsWith(COLUMNS[key]));
    if (idx < 0) throw new Error(`시트에서 '${COLUMNS[key]}' 헤더를 찾지 못했습니다.`);
    col[key] = idx;
  }

  const records: PaletteRecord[] = [];
  const warnings: string[] = [];

  rows.slice(headerIndex + 1).forEach((r, i) => {
    const line = headerIndex + i + 2;
    const get = (key: Column) => (r[col[key]] ?? '').trim();
    const title = get('title');
    const rawCategory = get('category');
    if (!title && !rawCategory) return; // 빈 행

    if (!(categories as readonly string[]).includes(rawCategory)) {
      warnings.push(`${line}행 '${title}': 알 수 없는 구분 '${rawCategory}'`);
      return;
    }
    const date = normalizeDate(get('date'));
    if (!date) {
      warnings.push(`${line}행 '${title}': 날짜 형식 오류 '${get('date')}'`);
      return;
    }

    const record: PaletteRecord = {
      category: rawCategory as Category,
      title,
      date,
      rating: null,
      note: '',
    };

    const note = get('note');
    if (note === '예정') record.planned = true;
    else if (note.startsWith('#')) record.tag = note;
    else record.note = note;

    const rating = get('rating');
    if (rating.startsWith('#')) {
      record.tag = rating;
    } else if (rating) {
      const value = Number(rating);
      if (Number.isFinite(value)) record.rating = value;
      else warnings.push(`${line}행 '${title}': 별점 형식 오류 '${rating}' (별점 없이 표시)`);
    }

    if (/^(y|yes|o|true|✓|★)$/i.test(get('rec'))) record.rec = true;

    records.push(record);
  });

  return { records, warnings };
}
