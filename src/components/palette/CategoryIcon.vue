<template>
  <!-- Flat line icons per category (24x24, stroke = currentColor) -->
  <svg
    class="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- 영화: 필름 프레임 -->
    <template v-if="category === '영화'">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4M3 12h18" />
    </template>
    <!-- 시리즈: TV -->
    <template v-else-if="category === '시리즈'">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="m17 2-5 5-5-5" />
    </template>
    <!-- 콘서트: 음표 -->
    <template v-else-if="category === '콘서트'">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </template>
    <!-- 전시: 액자 속 그림 -->
    <template v-else-if="category === '전시'">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-5-5L5 21" />
    </template>
    <!-- 책: 펼친 책 -->
    <template v-else-if="category === '책'">
      <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
      <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
    </template>
    <!-- 식당: 포크와 나이프 -->
    <template v-else-if="category === '식당'">
      <path d="M3 2v7a3 3 0 0 0 6 0V2M6 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7" />
    </template>
    <!-- 여행: 비행기 -->
    <template v-else-if="category === '여행'">
      <path
        d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
      />
    </template>
    <!-- 배움: 학사모 -->
    <template v-else-if="category === '배움'">
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3 2 9 2 12 0v-5M22 10v6" />
    </template>
  </svg>
</template>

<script setup lang="ts">
import type { Category } from '@/data/categories';

defineProps<{ category: Category }>();
</script>
