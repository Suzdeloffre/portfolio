<template>
  <!-- Language switcher: FR / EN SVG flags -->
  <div class="lang-switch" role="group" :aria-label="t('a11y.langGroup')">
    <button
      v-for="lang in languages"
      :key="lang.code"
      type="button"
      class="lang-btn label-ink"
      :class="{ active: locale === lang.code }"
      :aria-pressed="locale === lang.code"
      :aria-label="`${lang.code.toUpperCase()} – ${t('a11y.switchTo', { lang: t(`a11y.langNames.${lang.code}`) })}`"
      @click="switchLang(lang.code)"
    >
      <img
        :src="$asset(lang.flagSrc)"
        alt=""
        width="20"
        height="14"
        aria-hidden="true"
        class="flag-img"
      />
      <span class="lang-code">{{ lang.code.toUpperCase() }}</span>
    </button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const languages = [
  { code: 'fr', flagSrc: '/svg/flag-fr.svg' },
  { code: 'en', flagSrc: '/svg/flag-en.svg' }
]

function switchLang(code) {
  locale.value = code
  localStorage.setItem('lang', code)
  document.documentElement.lang = code
}
</script>

<style scoped>
/* One label (same etiquette.webp as the menu) holding FR | EN */
.lang-switch {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  min-height: 44px;
  padding: 0.3rem 1.1rem;
  background-image: url('/img/etiquette.webp');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  white-space: nowrap;
}

.lang-btn {
  display: flex;
  align-items: center;
  gap: 0.3em;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 600;
  min-height: 28px;
  padding: 0.25em 0.55em;
  border: none;
  border-bottom: 2px solid transparent;
  border-radius: 4px; /* keeps the active underline straight (label-ink is rounded) */
  cursor: pointer;
  color: var(--c-ink);
  transition: color 0.2s, border-color 0.2s;
}

.lang-btn + .lang-btn {
  border-left: 1px solid rgb(var(--c-bronze-rgb) / 0.5);
}

.lang-btn:hover {
  color: var(--c-brick);
}

.lang-btn.active {
  color: var(--c-brick);
  border-bottom-color: var(--c-brick);
}

.flag-img {
  display: block;
  border-radius: 2px;
  object-fit: cover;
}
</style>
