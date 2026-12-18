<template>
  <Teleport to="body">
    <div
      v-if="open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upcoming-title"
      class="fixed inset-0 z-40 flex items-center justify-center bg-ink/35 p-4 backdrop-blur-[2px]"
      @click.self="close"
    >
      <div class="w-full max-w-2xl rounded-2xl bg-paper p-5 shadow-sheet sm:p-6">
        <div class="mb-4 flex items-center justify-between">
          <h2
            id="upcoming-title"
            class="m-0 flex items-baseline gap-2 text-lg font-bold tracking-tight text-ink"
          >
            예정
            <span class="text-sm font-semibold text-muted">{{ items.length }}</span>
          </h2>
          <button
            ref="closeBtn"
            type="button"
            aria-label="닫기"
            class="rounded-lg p-1.5 text-secondary transition hover:bg-stonewell hover:text-ink focus:outline-none"
            @click="close"
          >
            <svg
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="grid max-h-[65vh] grid-cols-2 gap-2.5 overflow-y-auto sm:grid-cols-3 sm:gap-3">
          <div
            v-for="item in sorted"
            :key="`${item.category}|${item.title}|${item.date}`"
            class="flex flex-col rounded-xl bg-canvas p-4"
            :style="categoryVars(item.category)"
          >
            <div class="mb-3 flex items-start justify-between gap-2">
              <span
                class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg c-bg text-white"
                aria-hidden="true"
              >
                <CategoryIcon :category="item.category" />
              </span>
              <span
                v-if="dday(item.date)"
                class="shrink-0 rounded px-2 py-0.5 text-[11px] font-bold c-soft c-text"
              >
                {{ dday(item.date) }}
              </span>
            </div>
            <div
              class="line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-ink"
            >
              {{ item.title }}
            </div>
            <div class="mt-auto pt-2 text-xs text-secondary">
              <span class="font-medium c-text">{{ item.category }}</span>
              <span class="mx-1 text-muted">·</span>
              <span class="font-medium">{{ item.date }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { categoryVars } from '@/data/categories';
import type { PaletteRecord } from '@/data/records';
import { dateKey } from '@/data/utils';
import CategoryIcon from './CategoryIcon.vue';

const props = defineProps<{ items: PaletteRecord[] }>();
const open = defineModel<boolean>({ required: true });

const closeBtn = ref<HTMLButtonElement | null>(null);

/** 가까운 날짜부터 */
const sorted = computed(() => [...props.items].sort((a, b) => dateKey(a.date) - dateKey(b.date)));

/** 일 단위 날짜만 D-day 표시 (`YYYY-MM`, `YYYY`는 빈 문자열) */
function dday(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) return '';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((new Date(y, m - 1, d).getTime() - today.getTime()) / 86400000);
  return diff === 0 ? 'D-DAY' : diff > 0 ? `D-${diff}` : `D+${-diff}`;
}

function close() {
  open.value = false;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close();
}

watch(open, async (value) => {
  if (!value) return;
  await nextTick();
  closeBtn.value?.focus();
});

onMounted(() => document.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));
</script>
