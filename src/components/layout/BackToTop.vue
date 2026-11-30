<template>
  <button
    v-show="visible"
    type="button"
    class="back-to-top"
    :aria-label="t('footer.backToTop')"
    @click="scrollToTop"
  >
    <img
      :src="$asset('/svg/fleche.svg')"
      alt=""
      width="64"
      height="64"
      aria-hidden="true"
      class="arrow-svg"
    />
  </button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 400
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
/* Just the arrow: no circle, no background */
.back-to-top {
  position: fixed;
  bottom: 1.25rem;
  right: 1.25rem;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.back-to-top:hover {
  transform: translateY(-4px);
}

/* Rotate arrow a quarter-turn counter-clockwise so it points straight up */
.arrow-svg {
  width: 68px;
  height: auto;
  display: block;
  transform: rotate(-90deg);
  filter: drop-shadow(1px 2px 3px rgb(var(--c-ink-rgb) / 0.35));
}
</style>
