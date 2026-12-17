<template>
  <!-- Tactile palette swatch mark: one dot per category -->
  <span
    class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-stonewell shadow-[inset_0_1px_1px_rgba(30,28,26,0.03)]"
    aria-hidden="true"
  >
    <span class="flex flex-col items-center gap-[3px]">
      <span v-for="(row, i) in rows" :key="i" class="flex items-center gap-[3px]">
        <span
          v-for="cat in row"
          :key="cat"
          class="h-[5px] w-[5px] rounded-full"
          :style="{ background: categoryColors[cat].color }"
        />
      </span>
    </span>
  </span>
</template>

<script setup lang="ts">
import { categories, categoryColors } from '@/data/categories';

const rows = [categories.slice(0, 4), categories.slice(4)];
</script>
