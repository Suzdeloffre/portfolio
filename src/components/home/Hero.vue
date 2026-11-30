<template>
  <section id="home" class="hero-section">
    <!-- Scattered vintage postcards layer -->
    <PostcardStack />

    <div class="hero-container">
      <div class="hero-composition">
        <!-- Main "Portfolio" postcard shifted to the left (top layer, no label on it) -->
        <article class="hero-portfolio-card">
          <img
            :src="$asset('/img/PostcardPortfolio.webp')"
            fetchpriority="high"
            :alt="t('hero.title')"
            width="1080"
            height="654"
            class="hero-postcard-img"
          />
          <h1 class="sr-only">{{ t('hero.title') }} — {{ t('hero.name') }}</h1>
        </article>

        <!-- Blank postcard tucked half-underneath on the right with name, degree & welcome label -->
        <article class="hero-under-postcard">
          <div class="under-postcard-content">
            <p class="hero-name">{{ t('hero.name') }}</p>
            <p class="hero-meta">{{ t('hero.formation') }}</p>
            <p class="hero-meta">{{ t('hero.alternance') }}</p>

            <div class="under-welcome-wrap">
              <WelcomeLabel />
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import WelcomeLabel from './WelcomeLabel.vue'
import PostcardStack from './PostcardStack.vue'

const { t } = useI18n()
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  padding: 13.5rem 1.5rem 6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Allow scattered postcards to spill naturally without hard clipping */
  overflow: visible;
  background-color: transparent;
}

.hero-container {
  position: relative;
  z-index: 2;
  max-width: 1060px;
  width: 100%;
}

.hero-composition {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  min-height: 460px;
}

/* Main Portfolio postcard shifted left, sitting above the blank postcard */
.hero-portfolio-card {
  position: relative;
  z-index: 3;
  width: 58%;
  max-width: 615px;
  flex-shrink: 0;
  transform: rotate(-2.5deg);
  transition: transform var(--transition-med);
}

@media (hover: hover) {
  .hero-portfolio-card:hover {
    transform: rotate(-0.5deg) translateY(-4px);
  }
}

.hero-postcard-img {
  width: 100%;
  height: auto;
  display: block;
  filter: drop-shadow(6px 10px 22px rgb(var(--c-ink-rgb) / 0.34));
}

/* Blank postcard tucked half underneath to the bottom-right */
.hero-under-postcard {
  position: relative;
  z-index: 2;
  /* Bigger card; its left part sits under the Portfolio card, so the text
     starts after the overlap (padding-left > overlap width) */
  width: 54%;
  min-height: 360px;
  margin-left: -12%;
  margin-top: 10rem;
  /* One flat colour everywhere on the card */
  background: var(--c-linen);
  border: 2px solid var(--c-bronze);
  border-radius: 6px;
  padding: 2.75rem 2.25rem 2.25rem 10rem;
  display: flex;
  align-items: center;
  box-shadow: var(--shadow-card);
  transform: rotate(2.5deg);
}

.under-postcard-content {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.hero-name {
  font-family: var(--font-script);
  font-style: italic;
  font-weight: 500;
  /* Lovely May Script is wide: sized so the name stays on one line */
  font-size: clamp(2rem, 3.3vw, 3rem);
  white-space: nowrap;
  color: var(--color-navy);
  line-height: 1.1;
}

.hero-meta {
  font-family: var(--font-mono);
  font-size: 0.98rem;
  line-height: 1.45;
  color: var(--color-ink);
}

.under-welcome-wrap {
  margin-top: 0.85rem;
}

@media (max-width: 820px) {
  .hero-section {
    padding-top: 10.5rem;
  }

  .hero-composition {
    flex-direction: column;
    align-items: center;
    min-height: auto;
  }

  .hero-portfolio-card {
    width: 100%;
    max-width: 520px;
    transform: rotate(-1.5deg);
  }

  .hero-under-postcard {
    width: 96%;
    min-height: auto;
    margin-left: 0;
    margin-top: -1.5rem;
    padding: 2.5rem 1.25rem 1.5rem;
    transform: rotate(1deg);
  }
}
</style>
