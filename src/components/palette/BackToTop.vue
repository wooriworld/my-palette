<template>
  <button
    type="button"
    aria-label="맨 위로"
    title="맨 위로"
    class="fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-graphite text-white shadow-card transition duration-200 hover:bg-ink focus:outline-none sm:bottom-8 sm:right-8"
    :class="{ 'pointer-events-none translate-y-2 opacity-0': !visible }"
    @click="scrollToTop"
  >
    <svg
      class="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  </button>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const visible = ref(false);

const update = () => {
  visible.value = window.scrollY > 300;
};

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

onMounted(() => {
  window.addEventListener('scroll', update, { passive: true });
  update();
});
onBeforeUnmount(() => window.removeEventListener('scroll', update));
</script>
