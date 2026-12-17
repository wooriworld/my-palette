import { ref, shallowRef } from 'vue';
import type { PaletteRecord } from '@/data/records';
import { SHEET_CSV_URL, parseSheet } from '@/data/sheet';

type Status = 'idle' | 'loading' | 'ready' | 'error';

const records = shallowRef<PaletteRecord[]>([]);
const status = ref<Status>('idle');
const error = ref('');

async function load() {
  status.value = 'loading';
  error.value = '';
  try {
    const res = await fetch(SHEET_CSV_URL, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`시트를 불러오지 못했습니다 (HTTP ${res.status}).`);
    const result = parseSheet(await res.text());
    if (result.warnings.length) console.warn('[MyPalette] 건너뛴 시트 행:', result.warnings);
    records.value = result.records;
    status.value = 'ready';
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e);
    status.value = 'error';
  }
}

/** 구글 시트 기록 (앱 전체에서 한 번만 불러옴) */
export function useRecords() {
  if (status.value === 'idle') void load();
  return { records, status, error, reload: load };
}
