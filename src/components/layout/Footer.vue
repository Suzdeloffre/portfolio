<template>
  <footer class="site-footer">
    <div class="footer-container">
      <p class="footer-copy">{{ t('footer.copy') }}</p>
      <div class="footer-links">
        <a href="#legal" @click.prevent="openInfo('legal')">{{ t('footer.legal') }}</a>
        <span aria-hidden="true">·</span>
        <a href="#privacy" @click.prevent="openInfo('privacy')">{{ t('footer.privacy') }}</a>
      </div>
    </div>

    <!-- Simple info modal for legal notice & privacy policy -->
    <Teleport to="body">
      <div
        v-if="activeInfo"
        class="legal-backdrop"
        role="dialog"
        aria-modal="true"
        @click.self="activeInfo = null"
        @keydown.escape="activeInfo = null"
      >
        <div class="legal-dialog">
          <h2 class="legal-title">
            {{ activeInfo === 'legal' ? t('footer.legal') : t('footer.privacy') }}
          </h2>
          <p v-if="activeInfo === 'legal'" class="legal-text">
            Éditrice du site : Suzanne Deloffre — Portfolio académique BUT 3 Informatique (IUT de Belfort-Montbéliard). Hébergement statique gratuit.
          </p>
          <p v-else class="legal-text">
            Les données saisies dans le formulaire de contact (nom, prénom, e-mail, téléphone, message) sont uniquement utilisées pour vous répondre et conservées pendant 1 an maximum. Conformément au RGPD, vous pouvez demander l'accès ou la suppression de vos données par e-mail.
          </p>
          <button type="button" class="btn btn-navy mt-4" @click="activeInfo = null">
            {{ t('projects.close') }}
          </button>
        </div>
      </div>
    </Teleport>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const activeInfo = ref(null)

function openInfo(type) {
  activeInfo.value = type
}
</script>

<style scoped>
.site-footer {
  background: var(--color-old-paper);
  border-top: 2px solid var(--color-coffee);
  padding: 2rem 1.5rem;
}

.footer-container {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  font-family: var(--font-mono);
  font-size: 0.9rem;
}

.footer-links {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.legal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 230;
  background: rgb(var(--c-ink-rgb) / 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.legal-dialog {
  max-width: 560px;
  width: 100%;
  background: var(--color-parchment);
  border: 2px solid var(--color-coffee);
  border-radius: 6px;
  padding: 1.75rem;
  box-shadow: var(--shadow-hover);
}

.legal-title {
  font-family: var(--font-title);
  font-weight: 600;
  font-size: 1.6rem;
  color: var(--color-navy);
  margin-bottom: 0.75rem;
}

.legal-text {
  font-size: 0.95rem;
  line-height: 1.6;
}
</style>
