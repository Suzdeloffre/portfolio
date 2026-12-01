<template>
  <section id="experiences" class="experiences-section">
    <!-- Coffee stains from mockup -->
    <img :src="$asset('/img/tacheCafe3.webp')" alt="" width="200" height="208" loading="lazy" aria-hidden="true" class="exp-stain stain-top" />
    <img :src="$asset('/img/tacheCafe4.webp')" alt="" width="180" height="180" loading="lazy" aria-hidden="true" class="exp-stain stain-ring" />

    <div class="experiences-container">
      <h2 class="section-title text-center mb-6">{{ t('experiences.title') }}</h2>

      <!-- Clothesline rope -->
      <div class="clothesline-wrapper">
        <div class="rope-line" aria-hidden="true"></div>

        <div class="polaroids-track">
          <article
            v-for="(item, idx) in items"
            :key="item.id"
            class="exp-polaroid"
            :style="{ '--tilt': tilts[idx % tilts.length] }"
          >
            <!-- Clothespin using pince.svg -->
            <img
              :src="$asset('/svg/pince.svg')"
              alt=""
              width="34"
              height="44"
              loading="lazy"
              aria-hidden="true"
              class="clothespin-img"
            />

            <div class="exp-body">
              <span class="exp-year">{{ item.year }}</span>
              <h3 class="exp-title">{{ item.title }}</h3>
              <p class="exp-company">{{ item.company }}</p>
              <p v-if="item.description" class="exp-desc">{{ item.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
const items = computed(() => tm('experiences.items'))
const tilts = ['-5deg', '3deg', '-1deg', '4deg', '-4deg']
</script>

<style scoped>
.experiences-section {
  position: relative;
  padding: 3.5rem 1.5rem;
  background-color: transparent;
  overflow: hidden;
}

.exp-stain {
  position: absolute;
  pointer-events: none;
  opacity: 0.5;
}

.stain-top { top: 0.5rem; left: 45%; transform: translateX(-50%); width: 220px; height: auto; }
.stain-ring { bottom: 1rem; right: 5%; width: 190px; height: auto; }

.experiences-container {
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
}

.clothesline-wrapper {
  position: relative;
  padding-top: 1.5rem;
}

.rope-line {
  height: 4px;
  background: var(--color-coffee);
  border-radius: 2px;
  margin-bottom: -10px;
  opacity: 0.75;
}

.polaroids-track {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.75rem;
  padding-top: 1rem;
}

.exp-polaroid {
  position: relative;
  background: var(--c-cream);
  padding: 1.4rem 1rem 1rem;
  border: 1px solid rgb(var(--c-ink-rgb) / 0.22);
  box-shadow: var(--shadow-card);
  transform: rotate(var(--tilt, 0deg));
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

@media (hover: hover) {
  .exp-polaroid:hover {
    transform: rotate(0deg) translateY(-4px);
    box-shadow: var(--shadow-hover);
  }
}

.clothespin-img {
  position: absolute;
  top: -26px;
  left: 50%;
  transform: translateX(-50%);
  width: 32px;
  height: auto;
  pointer-events: none;
}

.exp-body {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.exp-year {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-brick);
}

.exp-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-navy);
}

.exp-company {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--color-coffee);
}

.exp-desc {
  font-size: 0.85rem;
  line-height: 1.45;
  color: var(--color-ink);
}

@media (max-width: 640px) {
  .polaroids-track {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-bottom: 1rem;
  }

  .exp-polaroid {
    flex: 0 0 240px;
    scroll-snap-align: start;
    transform: none;
  }
}
</style>
