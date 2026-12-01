<template>
  <!-- Welcome luggage tag using etiquette.webp -->
  <div class="welcome-tag" role="note">
    <p class="welcome-text label-ink">{{ t('hero.welcome') }}</p>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style scoped>
.welcome-tag {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-image: url('/img/etiquette.webp');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  padding: 1.35rem 2.75rem;
  filter: drop-shadow(4px 6px 14px rgb(var(--c-ink-rgb) / 0.28));
  max-width: 480px;
  text-align: center;
}

.welcome-text {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-navy);
  line-height: 1.4;
}
</style>
