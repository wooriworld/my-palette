<template>
  <div
    class="paper-texture min-h-screen text-ink selection:bg-terracotta-soft selection:text-terracotta"
  >
    <div class="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-9 lg:pb-16">
      <!-- Top Editorial Header -->
      <header class="mb-5 px-1">
        <div class="flex items-center gap-3">
          <LogoMark />
          <h1 class="m-0 text-2xl font-bold tracking-tight text-ink sm:text-[28px]">MyPalette</h1>
        </div>
      </header>

      <!-- Loading / Error -->
      <div
        v-if="status !== 'ready'"
        class="flex flex-col items-center justify-center gap-3 rounded-2xl bg-paper px-4 py-16 text-center shadow-card"
        role="status"
      >
        <template v-if="status === 'error'">
          <p class="m-0 text-sm font-semibold text-secondary">기록을 불러오지 못했습니다.</p>
          <p class="m-0 text-xs text-muted">{{ error }}</p>
          <button
            type="button"
            class="mt-1 h-9 rounded-xl border border-hairline bg-canvas px-4 text-xs font-semibold text-ink"
            @click="reload"
          >
            다시 시도
          </button>
        </template>
        <p v-else class="m-0 text-sm font-semibold text-secondary">기록을 불러오는 중…</p>
      </div>

      <template v-else>
        <!-- Year Tabs + Category Cards -->
        <section aria-label="연도 및 카테고리 선택" class="mb-6">
          <YearTabs v-model="year" :years="years" />

          <!-- 7-Category Summary Bento Grid -->
          <div
            class="grid grid-cols-2 gap-2.5 border-t border-hairline pt-4 sm:gap-3 lg:grid-cols-4"
          >
            <CategoryCard
              v-for="cat in categories"
              :key="cat"
              :category="cat"
              :rows="yearRows.filter((x) => x.category === cat)"
              :prev-count="prevCountOf(cat)"
              :active="activeCategory === cat"
              @select="selectCategory(cat)"
            />
          </div>
        </section>

        <!-- Feed Controls & Curated Item List -->
        <section
          ref="feedEl"
          aria-label="취향 기록 목록"
          class="scroll-mt-4 rounded-2xl bg-paper px-4 pb-2 pt-4 shadow-card sm:px-6 sm:pb-3 sm:pt-5"
          :style="categoryVars(activeCategory)"
        >
          <!-- Feed Title / Search & Sort Bar -->
          <div
            class="-mx-4 flex items-center justify-between gap-3 border-b border-hairline px-4 pb-4 sm:-mx-6 sm:px-6"
          >
            <h3
              class="m-0 shrink-0 whitespace-nowrap text-[15px] font-bold tracking-tight text-ink sm:text-lg"
            >
              {{ year }}년 {{ activeCategory }} 기록
            </h3>

            <div class="flex min-w-0 flex-1 items-center justify-end gap-1.5 sm:flex-none sm:gap-2">
              <!-- Search Input -->
              <div class="relative min-w-0 flex-1 sm:w-40 sm:flex-none">
                <svg
                  class="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  ref="searchInputEl"
                  v-model="searchQuery"
                  type="search"
                  placeholder="검색"
                  aria-label="제목, 메모, 태그로 검색"
                  class="h-9 w-full rounded-xl border border-hairline bg-canvas pl-8 pr-7 text-sm sm:pl-9 sm:pr-9 text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  v-if="searchQuery.trim()"
                  type="button"
                  aria-label="검색어 지우기"
                  class="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1 sm:right-2.5 text-muted hover:bg-stonewell hover:text-ink"
                  @click="clearSearch"
                >
                  <svg
                    class="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <!-- Sort & Direction Controls -->
              <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <label for="sort" class="sr-only">정렬 기준</label>
                <select
                  id="sort"
                  v-model="sortBy"
                  class="h-9 rounded-xl border border-hairline bg-canvas px-2 text-xs sm:px-3 font-semibold text-ink focus:outline-none"
                >
                  <option value="rating">별점순</option>
                  <option value="date">날짜순</option>
                </select>

                <button
                  type="button"
                  class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-canvas text-sm font-semibold text-ink focus:outline-none"
                  :title="directionLabel"
                  :aria-label="directionLabel"
                  @click="descending = !descending"
                >
                  {{ descending ? '↓' : '↑' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Feed List: re-keyed on category click so the reveal animation replays -->
          <div :key="feedKey" class="flex flex-col">
            <div
              v-if="!feedRows.length"
              class="my-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-hairline bg-canvas px-4 py-12 text-center"
            >
              <p class="m-0 text-sm font-semibold text-secondary">조건에 맞는 기록이 없습니다.</p>
            </div>
            <RecordRow
              v-for="(item, i) in feedRows"
              :key="`${item.title}|${item.date}`"
              :item="item"
              :animation-delay="animateFeed ? 280 + Math.min(i * 55, 1100) : null"
            />
          </div>
        </section>

        <!-- Spacer: lets short lists still scroll so the feed title reaches the top -->
        <div aria-hidden="true" :style="{ height: `${spacerHeight}px` }" />
      </template>
    </div>

    <BackToTop />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { categories, categoryVars, type Category } from '@/data/categories';
import { compareRecords, matchesQuery, yearOf, type SortBy } from '@/data/utils';
import BackToTop from '@/components/palette/BackToTop.vue';
import CategoryCard from '@/components/palette/CategoryCard.vue';
import LogoMark from '@/components/palette/LogoMark.vue';
import RecordRow from '@/components/palette/RecordRow.vue';
import YearTabs from '@/components/palette/YearTabs.vue';
import { useRecords } from '@/composables/useRecords';

const { records, status, error, reload } = useRecords();

const years = computed(() => [...new Set(records.value.map(yearOf))].sort().reverse());
const earliestYear = computed(() => years.value[years.value.length - 1] ?? '');

const year = ref(String(new Date().getFullYear()));
// 데이터를 불러오면 가장 최근 연도 선택 (현재 연도가 목록에 없을 때)
watch(
  years,
  (list) => {
    if (list.length && !list.includes(year.value)) year.value = list[0]!;
  },
  { immediate: true },
);
const activeCategory = ref<Category>('영화');
const sortBy = ref<SortBy>('rating');
const descending = ref(true);
const searchQuery = ref('');

/** Bars animate only right after a category card is clicked */
const animateFeed = ref(false);
const feedKey = ref(0);
watch([year, sortBy, descending, searchQuery], () => (animateFeed.value = false));

const yearRows = computed(() => records.value.filter((x) => yearOf(x) === year.value));

const feedRows = computed(() =>
  yearRows.value
    .filter((x) => x.category === activeCategory.value && matchesQuery(x, searchQuery.value))
    .sort((a, b) => compareRecords(a, b, sortBy.value, descending.value)),
);

const directionLabel = computed(() =>
  sortBy.value === 'date'
    ? descending.value
      ? '최신순'
      : '오래된순'
    : descending.value
      ? '높은 별점순'
      : '낮은 별점순',
);

function prevCountOf(cat: Category): number | null {
  const prevYear = String(Number(year.value) - 1);
  const hasPrev = years.value.includes(prevYear) || Number(prevYear) >= Number(earliestYear.value);
  if (!hasPrev) return null;
  return records.value.filter((x) => yearOf(x) === prevYear && x.category === cat).length;
}

const feedEl = ref<HTMLElement | null>(null);
const searchInputEl = ref<HTMLInputElement | null>(null);
const spacerHeight = ref(0);

/** 목록이 짧아도 제목이 화면 맨 위까지 올라갈 수 있게 아래 여백 확보 */
function updateFeedSpacer() {
  if (!feedEl.value) return;
  spacerHeight.value = Math.max(0, window.innerHeight - feedEl.value.offsetHeight - 16);
}

async function selectCategory(cat: Category) {
  activeCategory.value = cat;
  animateFeed.value = true;
  feedKey.value++;
  await nextTick();
  // 선택한 카테고리의 기록 제목까지 스크롤
  updateFeedSpacer();
  await nextTick();
  feedEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function clearSearch() {
  searchQuery.value = '';
  searchInputEl.value?.focus();
}

onMounted(() => window.addEventListener('resize', updateFeedSpacer));
onBeforeUnmount(() => window.removeEventListener('resize', updateFeedSpacer));
</script>
