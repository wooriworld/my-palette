<template>
  <article
    class="flex items-center justify-between gap-4 border-b border-hairline/70 py-4 last:border-b-0"
  >
    <!-- Left: mobile = [추천] title / date | badges on two lines; sm+ = all in one line -->
    <div
      class="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5 sm:gap-y-1"
    >
      <div class="flex min-w-0 items-center gap-2 sm:contents">
        <span v-if="item.rec" :class="[BADGE, 'shrink-0 c-soft c-accent']">
          <ThumbIcon />
          <span>추천</span>
        </span>
        <span class="min-w-0 text-[15px] font-semibold tracking-tight text-ink">{{
          item.title
        }}</span>
      </div>
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 sm:contents">
        <span class="text-xs font-medium text-secondary">{{ item.date }}</span>
        <span v-if="item.note" :class="[BADGE, 'bg-stonewell text-ink/80']">{{ item.note }}</span>
        <span v-if="item.tag" :class="[BADGE, 'c-soft c-text']">{{ item.tag }}</span>
      </div>
    </div>

    <!-- Right: rating / planned status -->
    <div class="flex shrink-0 items-center gap-2.5">
      <span v-if="item.planned" :class="[BADGE, 'bg-stonewell text-ink/80']">예정</span>
      <template v-else-if="item.rating != null">
        <div class="h-1.5 w-14 overflow-hidden rounded-full bg-stonewell sm:w-16">
          <div
            class="h-full rounded-full transition-all duration-300"
            :class="{ 'bar-animate': animationDelay !== null }"
            :style="{
              width: `${pct}%`,
              '--w': `${pct}%`,
              background: scoreColor(0),
              animationDelay: animationDelay !== null ? `${animationDelay}ms` : undefined,
            }"
          />
        </div>
        <div
          class="w-7 text-right text-[15px] font-bold leading-none"
          :class="{ 'score-animate': animationDelay !== null }"
          :style="{
            color: scoreColor(35),
            animationDelay: animationDelay !== null ? `${animationDelay + 120}ms` : undefined,
          }"
        >
          {{ item.rating.toFixed(1) }}
        </div>
      </template>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { PaletteRecord } from '@/data/records';
import ThumbIcon from './ThumbIcon.vue';

const props = defineProps<{
  item: PaletteRecord;
  /** Bar/score reveal delay in ms; null = no animation */
  animationDelay: number | null;
}>();

const BADGE = 'inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold';

const pct = computed(() => Math.max(0, Math.min(100, ((props.item.rating ?? 0) / 5) * 100)));

/**
 * 점수에 따른 카테고리 색 그라데이션 (밝고 선명한 톤)
 * 5점: 가장 선명한 색(vivid) → 1점: 같은 색조의 밝은 파스텔
 */
function scoreColor(minPct: number) {
  const t = Math.max(0, Math.min(1, ((props.item.rating ?? 0) - 1) / 4));
  return `color-mix(in oklab, var(--c-vivid) ${Math.round(minPct + t * (100 - minPct))}%, var(--c))`;
}
</script>
