<template>
  <!-- Sticky lace menu: top drawer + large lace handle + medallion with photo -->
  <header
    class="nav-sticky"
    :class="{ expanded: isExpanded }"
    :style="{ '--drawer-h': `${drawerHeight}px` }"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- Top bar containing luggage-tag links & language switcher -->
    <nav
      id="main-nav"
      ref="drawerEl"
      class="nav-drawer"
      :inert="!isExpanded"
      @keydown.escape="closeMenu"
    >
      <a href="#home" class="nav-brand" @click="closeMenu">{{ t('hero.name') }}</a>

      <ul role="list" class="nav-links">
        <li v-for="item in navItems" :key="item.id">
          <a
            :href="`#${item.id}`"
            class="nav-tag-link"
            :class="{ active: activeSection === item.id }"
            @click="closeMenu"
          >
            <span class="label-ink">{{ t(`nav.${item.key}`) }}</span>
          </a>
        </li>
        <!-- Languages sit in the same row, shaped like the other labels -->
        <li class="nav-lang-item">
          <LanguageSwitch />
        </li>
      </ul>
    </nav>

    <!-- The lace itself IS the sticky dropdown handle (no gap with nav-drawer) -->
    <div
      class="lace-handle"
      @click="toggleMenu"
    >
      <div class="lace-repeat" aria-hidden="true"></div>

      <!-- Hanging medallion on the right side with Suzanne's face inside -->
      <button
        type="button"
        class="medallion-btn"
        :aria-expanded="isExpanded"
        aria-controls="main-nav"
        :aria-label="t('a11y.menuToggle')"
        @click.stop="toggleMenu"
        @keydown.escape="closeMenu"
      >
        <div class="medallion-composite" :class="{ small: isScrolled }">
          <img
            :src="$asset('/img/medaillon.webp')"
            alt=""
            width="516"
            height="484"
            aria-hidden="true"
            class="medallion-frame"
          />
          <!-- Photo placed ABOVE the frame, clipped to the inner right oval -->
          <img
            :src="$asset('/img/photo-medaillon.webp')"
            alt="Suzanne Deloffre"
            width="500"
            height="333"
            class="medallion-face"
          />
        </div>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useScrollMenu } from '@/composables/useScrollMenu'
import LanguageSwitch from './LanguageSwitch.vue'

const { t } = useI18n()
const { isScrolled, activeSection } = useScrollMenu(80)

const menuOpen = ref(false)
const isHovered = ref(false)

const isExpanded = computed(() => !isScrolled.value || menuOpen.value || isHovered.value)

const navItems = [
  { id: 'home',     key: 'home' },
  { id: 'about',    key: 'about' },
  { id: 'projects', key: 'projects' },
  { id: 'contact',  key: 'contact' }
]

// Real height of the drawer (it changes with the window width), so the
// collapsed menu always hides it completely, at every screen size
const drawerEl = ref(null)
const drawerHeight = ref(76)
let resizeObserver = null

onMounted(() => {
  const measure = () => {
    if (drawerEl.value) drawerHeight.value = drawerEl.value.offsetHeight
  }
  measure()
  resizeObserver = new ResizeObserver(measure)
  resizeObserver.observe(drawerEl.value)
})

onUnmounted(() => resizeObserver?.disconnect())

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
  isHovered.value = false
}
</script>

<style scoped>
.nav-sticky {
  /* Medallion size follows the window width */
  --med-w: clamp(145px, 14vw, 210px);

  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 120;
  transform: translateY(calc(-1 * var(--drawer-h, 76px)));
  transition: transform 0.35s ease;
  pointer-events: auto;
}

.nav-sticky.expanded {
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .nav-sticky { transition: none; }
  .medallion-composite { transition: none; }
}

/* Bar: name on the left, labels in the middle, room for the medallion on the right */
.nav-drawer {
  position: relative;
  min-height: 76px;
  background: rgb(var(--c-kraft-rgb) / 0.97);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  padding: 0.75rem calc(var(--med-w) * 0.75) 0.75rem 1.5rem;
}

.nav-brand {
  flex-shrink: 0;
  margin-right: auto;
  font-family: var(--font-script);
  font-style: italic;
  font-weight: 500;
  font-size: clamp(1.7rem, 2.6vw, 2.4rem);
  color: var(--c-navy);
  text-decoration: none;
  white-space: nowrap;
  line-height: 1;
}

.nav-brand:hover {
  color: var(--c-brick);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(0.4rem, 1.2vw, 1.1rem);
  list-style: none;
  flex-wrap: nowrap;
  margin-right: auto;
}

.nav-tag-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: clamp(96px, 9.5vw, 130px);
  min-height: 44px;
  padding: 0.45rem clamp(0.8rem, 1.4vw, 1.3rem);
  background-image: url('/img/etiquette.webp');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  font-family: var(--font-mono);
  font-size: clamp(0.8rem, 1vw, 0.92rem);
  font-weight: 600;
  color: var(--c-ink);
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.2s ease, filter 0.2s ease;
}

.nav-tag-link:hover,
.nav-tag-link.active {
  transform: translateY(-2px);
  color: var(--c-brick);
  filter: drop-shadow(0 3px 5px rgb(var(--c-ink-rgb) / 0.28));
}

/* Lace strip directly flush against the nav drawer */
.lace-handle {
  position: relative;
  height: 64px;
  margin-top: -1px;
  cursor: pointer;
}

.lace-repeat {
  width: 100%;
  height: 100%;
  background-image: url('/img/dentelle.webp');
  background-repeat: repeat-x;
  background-position: top left;
  background-size: auto 64px;
  filter: drop-shadow(0 4px 8px rgb(var(--c-ink-rgb) / 0.22));
}

/* Medallion: the chain goes up into the bar, the locket hangs on the lace */
.medallion-btn {
  position: absolute;
  top: calc(var(--med-w) * -0.55);
  right: 1rem;
  z-index: 3;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}

.medallion-composite {
  position: relative;
  width: var(--med-w);
  height: calc(var(--med-w) * 0.938);
  filter: drop-shadow(0 6px 12px rgb(var(--c-ink-rgb) / 0.35));
  transition: transform 0.3s ease;
  transform-origin: top right;
}

.medallion-composite.small {
  transform: scale(0.8);
}

.medallion-btn:hover .medallion-composite {
  transform: rotate(-3deg) scale(1.04);
}

.medallion-btn:hover .medallion-composite.small {
  transform: rotate(-3deg) scale(0.83);
}

.medallion-frame {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

/* Inner area of the right (empty) oval of medaillon.webp, measured on the 516x484 image */
.medallion-face {
  position: absolute;
  z-index: 3;
  top: 52.3%;
  left: 47.2%;
  width: 18.6%;
  height: 35.6%;
  border-radius: 50%;
  object-fit: cover;
  object-position: 43% 25%;
  box-shadow: inset 0 0 6px rgb(var(--c-ink-rgb) / 0.4);
}

/* Medium screens: not enough room for the name next to the labels */
@media (max-width: 1180px) {
  .nav-brand {
    display: none;
  }

  .nav-links {
    margin-left: auto;
  }
}

@media (max-width: 720px) {
  .nav-sticky {
    --med-w: 130px;
  }

  /* Above the medallion: its chain no longer covers the language buttons */
  .nav-drawer {
    z-index: 4;
    min-height: 108px;
    padding: 0.75rem 1rem;
  }

  .nav-links {
    flex-wrap: wrap;
    gap: 0.45rem;
    justify-content: center;
    margin: 0;
  }

  .nav-tag-link {
    min-width: 96px;
    font-size: 0.8rem;
    padding: 0.3rem 0.85rem;
  }

  .lace-handle {
    height: 44px;
  }

  .lace-repeat {
    background-size: auto 44px;
  }

  .medallion-btn {
    right: 0.25rem;
    top: -50px;
  }
}
</style>
