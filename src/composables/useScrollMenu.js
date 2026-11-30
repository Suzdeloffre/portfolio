// useScrollMenu.js — Tracks scroll position to collapse the nav menu
import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollMenu(threshold = 80) {
  // true when user has scrolled past the threshold and menu should collapse
  const isScrolled = ref(false)
  // which section is currently visible (for active link highlight)
  const activeSection = ref('home')

  const sections = ['home', 'about', 'projects', 'contact']

  function onScroll() {
    isScrolled.value = window.scrollY > threshold

    // Find the section closest to the top of the viewport
    for (const id of [...sections].reverse()) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= 120) {
        activeSection.value = id
        break
      }
    }
  }

  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
  onUnmounted(() => window.removeEventListener('scroll', onScroll))

  return { isScrolled, activeSection }
}
