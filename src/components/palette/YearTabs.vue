<template>
  <nav
    aria-label="연도 선택"
    class="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-4"
  >
    <!-- 맨 앞: 예정 (누르면 팝업) -->
    <template v-if="plannedCount">
      <button
        type="button"
        class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-dashed border-[#BDB5AA] bg-paper px-4 py-2 text-xs font-semibold text-ink transition hover:bg-stonewell sm:text-[13px]"
        @click="emit('open-upcoming')"
      >
        <span>예정</span>
        <span class="text-[11px] font-bold text-muted">{{ plannedCount }}</span>
      </button>
      <span class="mx-1 h-5 w-px shrink-0 bg-hairline" aria-hidden="true" />
    </template>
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
defineProps<{ years: string[]; plannedCount: number }>();
const emit = defineEmits<{ 'open-upcoming': [] }>();

const model = defineModel<string>({ required: true });
</script>
