<template>
  <section id="hobbies" class="hobbies-section">
    <div class="hobbies-container">
      <!-- Hanging postcard for hobbies -->
      <article class="hanging-postcard">
        <div class="pin-placeholder img-placeholder" aria-hidden="true">
          pince-hobbies.svg
        </div>

        <h2 class="hobbies-title">{{ t('about.hobbiesTitle') }}</h2>

        <div class="hobbies-grid">
          <div
            v-for="hobby in hobbies"
            :key="hobby.label"
            class="hobby-item"
          >
            <span class="hobby-emoji" aria-hidden="true">{{ hobby.emoji }}</span>
            <div>
              <h3 class="hobby-name">{{ hobby.label }}</h3>
              <p class="hobby-detail">{{ hobby.detail }}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
const hobbies = computed(() => tm('about.hobbies'))
</script>

<style scoped>
.hobbies-section {
  padding: 2rem 1.5rem 4rem;
  background-color: transparent;
}

.hobbies-container {
  max-width: 820px;
  margin: 0 auto;
}

.hanging-postcard {
  position: relative;
  background-color: var(--color-old-paper);
  background-image: url('/svg/cartepostaleVierge-removebg-preview.svg');
  background-size: 100% 100%;
  border: 2px solid var(--color-coffee);
  border-radius: 6px;
  padding: 2.25rem 2rem 2rem;
  box-shadow: var(--shadow-card);
  transform: rotate(-1deg);
}

.pin-placeholder {
  position: absolute;
  top: -16px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 26px;
  font-size: 0.6rem;
}

.hobbies-title {
  font-family: var(--font-title);
  font-weight: 600;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  color: var(--color-navy);
  text-align: center;
  margin-bottom: 1.5rem;
}

.hobbies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.hobby-item {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  background: rgb(var(--c-cream-rgb) / 0.88);
  border: 1px solid rgb(var(--c-bronze-rgb) / 0.3);
  border-radius: 4px;
  padding: 0.85rem 1rem;
}

.hobby-emoji {
  font-size: 1.75rem;
  flex-shrink: 0;
}

.hobby-name {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-navy);
}

.hobby-detail {
  font-size: 0.85rem;
  color: var(--color-ink);
}

@media (max-width: 640px) {
  .hanging-postcard {
    transform: none;
    padding: 1.75rem 1.25rem;
  }
}
</style>
