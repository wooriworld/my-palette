<template>
  <nav
    aria-label="연도 선택"
    class="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-4"
  >
    <button
      v-for="yr in years"
      :key="yr"
      type="button"
      :aria-pressed="model === yr"
      :class="
        model === yr
          ? 'inline-flex shrink-0 items-center gap-2 rounded-full border border-graphite bg-graphite px-4 py-2 text-xs font-bold text-white transition sm:text-[13px]'
          : 'inline-flex shrink-0 items-center gap-2 rounded-full border border-hairline bg-canvas px-4 py-2 text-xs font-medium text-secondary transition hover:border-[#D6CDBF] hover:bg-stonewell hover:!text-ink sm:text-[13px]'
      "
      @click="model = yr"
    >
      <span>{{ yr }}년</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
defineProps<{ years: string[] }>();

const model = defineModel<string>({ required: true });
</script>
