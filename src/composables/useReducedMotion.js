// useReducedMotion.js — Detects user preference for reduced animations
import { ref, onMounted, onUnmounted } from 'vue'

export function useReducedMotion() {
  const prefersReduced = ref(false)

  function update(e) {
    prefersReduced.value = e.matches
  }

  onMounted(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReduced.value = mq.matches
    mq.addEventListener('change', update)

    onUnmounted(() => mq.removeEventListener('change', update))
  })

  return { prefersReduced }
}
