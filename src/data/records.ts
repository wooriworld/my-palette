import type { Category } from './categories';

export interface PaletteRecord {
  category: Category;
  title: string;
  /** `YYYY`, `YYYY-MM` or `YYYY-MM-DD` */
  date: string;
  rating: number | null;
  note: string;
  tag?: string;
  /** 추천 */
  rec?: boolean;
  /** 예정 */
  planned?: boolean;
}
