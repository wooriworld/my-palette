<template>
  <button
    type="button"
    :aria-pressed="active"
    class="group flex min-w-0 cursor-pointer flex-col rounded-2xl p-3 text-left sm:p-4 shadow-card transition duration-150"
    :class="active ? 'c-soft' : 'bg-paper hover:-translate-y-0.5 hover:shadow-cardHover'"
    :style="categoryVars(category)"
    @click="emit('select')"
  >
    <div class="flex items-start justify-between gap-2">
      <div class="flex items-center gap-2">
        <span
          class="c-bg inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
          aria-hidden="true"
        >
          <CategoryIcon :category="category" />
        </span>
        <span class="text-sm font-bold" :class="active ? 'c-text' : 'text-ink'">{{
          category
        }}</span>
      </div>
      <div class="text-right">
        <strong
          class="block text-xl font-bold tracking-tight"
          :class="active ? 'c-text' : 'text-ink'"
        >
          {{ count }}건
        </strong>
        <span
          v-if="diff === null"
          class="invisible mt-0.5 block text-[11px] font-semibold"
          aria-hidden="true"
        >
          –
        </span>
        <span v-else-if="diff > 0" class="mt-0.5 block text-[11px] font-semibold text-[#DB4241]"
          >▲ {{ diff }}</span
        >
        <span v-else-if="diff < 0" class="mt-0.5 block text-[11px] font-semibold text-[#1A73D5]">
          ▼ {{ Math.abs(diff) }}
        </span>
        <span
          v-else
          class="mt-0.5 block text-[11px] font-semibold text-muted"
          title="전년 동일"
          aria-label="전년 동일"
        >
          –
        </span>
      </div>
    </div>

    <!-- Fixed-height area: always as tall as a 3-item list so dividers line up -->
    <div class="mt-3 h-[71px] w-full overflow-hidden border-t border-hairline/80 pt-2.5">
      <div v-if="topTags.length" class="flex flex-wrap gap-1.5">
        <span
          v-for="tag in topTags"
          :key="tag"
          class="c-text rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
          :class="active ? 'bg-paper' : 'c-soft'"
        >
          {{ tag }}
        </span>
      </div>
      <ol v-else-if="topRecs.length" class="space-y-1.5">
        <li
          v-for="x in topRecs"
          :key="x.title + x.date"
          class="flex items-center justify-between gap-2 text-xs"
        >
          <span class="flex min-w-0 items-center gap-1.5 text-ink">
            <span class="c-accent"><ThumbIcon /></span>
            <span class="truncate font-medium">{{ x.title }}</span>
          </span>
          <span v-if="x.rating != null" class="shrink-0 font-bold text-graphite">{{
            x.rating.toFixed(1)
          }}</span>
        </li>
      </ol>
    </div>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TAG_CATEGORIES, categoryVars, type Category } from '@/data/categories';
import type { PaletteRecord } from '@/data/records';
import { dateKey } from '@/data/utils';
import CategoryIcon from './CategoryIcon.vue';
import ThumbIcon from './ThumbIcon.vue';

const props = defineProps<{
  category: Category;
  /** This year's records in this category */
  rows: PaletteRecord[];
  /** Previous year's count, or null when there is no previous year to compare with */
  prevCount: number | null;
  active: boolean;
}>();

const emit = defineEmits<{ select: [] }>();

const count = computed(() => props.rows.length);

/** Year-over-year delta; null hides the indicator (placeholder keeps header height) */
const diff = computed(() => {
  if (props.prevCount === null || (count.value === 0 && props.prevCount === 0)) return null;
  return count.value - props.prevCount;
});

/** Top 3 tags (for tag categories), most frequent first, then most recent */
const topTags = computed(() => {
  if (!TAG_CATEGORIES.includes(props.category)) return [];
  const tagged = props.rows.filter((x) => x.tag);
  const freq: Record<string, number> = {};
  tagged.forEach((x) => (freq[x.tag!] = (freq[x.tag!] ?? 0) + 1));
  const sorted = [...tagged].sort(
    (a, b) => (freq[b.tag!] ?? 0) - (freq[a.tag!] ?? 0) || dateKey(b.date) - dateKey(a.date),
  );
  return [...new Set(sorted.map((x) => x.tag!))].slice(0, 3);
});

/** Top 3 recommended items (for other categories) */
const topRecs = computed(() => {
  if (TAG_CATEGORIES.includes(props.category)) return [];
  return props.rows
    .filter((x) => x.rec)
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || dateKey(b.date) - dateKey(a.date))
    .slice(0, 3);
});
</script>
