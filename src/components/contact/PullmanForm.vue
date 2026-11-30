<template>
  <section id="contact" class="contact-section">
    <div class="contact-container">
      <h2 class="section-title text-center mb-10">{{ t('contact.title') }}</h2>

      <!-- Vintage clipboard in the label colours, held by the binder clip of pince.svg -->
      <div class="clipboard">
        <img
          :src="$asset('/svg/pince-encre.svg')"
          alt=""
          width="180"
          height="180"
          aria-hidden="true"
          class="clipboard-clip"
        />
      <form
        class="board-form"
        novalidate
        @submit.prevent="handleSubmit"
      >
        <div class="form-header">
          <p class="form-sub">{{ t('contact.formSubtitle') }}</p>
        </div>

        <!-- Anti-spam honeypot field -->
        <div class="honeypot" aria-hidden="true">
          <label for="website">Website</label>
          <input id="website" v-model="form.honeypot" type="text" tabindex="-1" autocomplete="off" />
        </div>

        <div class="form-grid">
          <!-- Last name -->
          <div class="field-group">
            <label for="contact-name" class="field-label">
              {{ t('contact.fields.name') }} *
            </label>
            <input
              id="contact-name"
              v-model.trim="form.name"
              type="text"
              class="dotted-input"
              required
              :aria-invalid="Boolean(errors.name)"
              aria-describedby="err-name"
            />
            <span v-if="errors.name" id="err-name" class="field-error" role="alert">
              {{ errors.name }}
            </span>
          </div>

          <!-- First name -->
          <div class="field-group">
            <label for="contact-firstname" class="field-label">
              {{ t('contact.fields.firstname') }} *
            </label>
            <input
              id="contact-firstname"
              v-model.trim="form.firstname"
              type="text"
              class="dotted-input"
              required
              :aria-invalid="Boolean(errors.firstname)"
              aria-describedby="err-firstname"
            />
            <span v-if="errors.firstname" id="err-firstname" class="field-error" role="alert">
              {{ errors.firstname }}
            </span>
          </div>

          <!-- Email -->
          <div class="field-group">
            <label for="contact-email" class="field-label">
              {{ t('contact.fields.email') }} *
            </label>
            <input
              id="contact-email"
              v-model.trim="form.email"
              type="email"
              class="dotted-input"
              required
              :aria-invalid="Boolean(errors.email)"
              aria-describedby="err-email"
            />
            <span v-if="errors.email" id="err-email" class="field-error" role="alert">
              {{ errors.email }}
            </span>
          </div>

          <!-- Phone -->
          <div class="field-group">
            <label for="contact-phone" class="field-label">
              {{ t('contact.fields.phone') }}
            </label>
            <input
              id="contact-phone"
              v-model.trim="form.phone"
              type="tel"
              class="dotted-input"
            />
          </div>
        </div>

        <!-- Message -->
        <div class="field-group mt-4">
          <label for="contact-message" class="field-label">
            {{ t('contact.fields.message') }} *
          </label>
          <textarea
            id="contact-message"
            v-model.trim="form.message"
            rows="4"
            class="dotted-input"
            required
            :aria-invalid="Boolean(errors.message)"
            aria-describedby="err-message"
          ></textarea>
          <span v-if="errors.message" id="err-message" class="field-error" role="alert">
            {{ errors.message }}
          </span>
        </div>

        <!-- GDPR Consent (Yes/No) -->
        <fieldset class="consent-box">
          <legend class="consent-legend">{{ t('contact.consent') }} *</legend>
          <div class="consent-options">
            <label class="radio-label">
              <input v-model="form.consent" type="radio" value="yes" />
              <span>{{ t('contact.consentYes') }}</span>
            </label>
            <label class="radio-label">
              <input v-model="form.consent" type="radio" value="no" />
              <span>{{ t('contact.consentNo') }}</span>
            </label>
          </div>
          <span v-if="errors.consent" class="field-error" role="alert">
            {{ errors.consent }}
          </span>
        </fieldset>

        <!-- Submit stamp button with text centered inside stamp.svg -->
        <div class="form-actions">
          <button
            type="submit"
            class="send-stamp-btn"
            :disabled="isSubmitting"
          >
            <img :src="$asset('/svg/stamp.svg')" alt="" width="130" height="84" aria-hidden="true" class="send-stamp-bg" />
            <span class="send-stamp-text">
              {{ isSubmitting ? '...' : t('contact.send') }}
            </span>
          </button>
        </div>

        <!-- Status message -->
        <p
          v-if="statusMessage"
          class="form-status"
          :class="statusType"
          role="status"
          aria-live="polite"
        >
          {{ statusMessage }}
        </p>
      </form>
      </div>

      <!-- Coffee Cups section -->
      <CoffeeCups />
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import CoffeeCups from './CoffeeCups.vue'

const { t, locale } = useI18n()

const form = reactive({
  name: '',
  firstname: '',
  email: '',
  phone: '',
  message: '',
  consent: '',
  honeypot: ''
})

const errors = reactive({
  name: '',
  firstname: '',
  email: '',
  message: '',
  consent: ''
})

const isSubmitting = ref(false)
const statusMessage = ref('')
const statusType = ref('')

// Formspree form (messages are forwarded to my mailbox)
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xvkajrwg'

function validate() {
  errors.name = form.name ? '' : t('contact.errors.name')
  errors.firstname = form.firstname ? '' : t('contact.errors.firstname')
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : t('contact.errors.email')
  errors.message = form.message ? '' : t('contact.errors.message')
  errors.consent = form.consent === 'yes' ? '' : t('contact.errors.consent')

  return !Object.values(errors).some(Boolean)
}

async function handleSubmit() {
  // Honeypot filled in = bot: pretend nothing happened
  if (form.honeypot) return

  statusMessage.value = ''
  if (!validate()) return

  isSubmitting.value = true
  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        nom: form.name,
        prenom: form.firstname,
        email: form.email, // Formspree uses this field as the reply-to address
        telephone: form.phone || '-',
        message: form.message,
        consentement: 'oui',
        langue: locale.value,
        _subject: `${t('contact.subject')} — ${form.firstname} ${form.name}`
      })
    })

    if (!response.ok) throw new Error(`Formspree ${response.status}`)

    statusType.value = 'success'
    statusMessage.value = t('contact.successMsg')
    Object.assign(form, { name: '', firstname: '', email: '', phone: '', message: '', consent: '' })
  } catch {
    // Network error or refusal by Formspree: the message was NOT sent, say so
    statusType.value = 'error'
    statusMessage.value = t('contact.errorMsg')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.contact-section {
  padding: 4rem 1.5rem 3rem;
  background-color: transparent;
}

.contact-container {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

/* Clipboard: kraft board with the same double frame line as the labels */
.clipboard {
  position: relative;
  max-width: 760px;
  width: 100%;
  margin: 4.5rem auto 0;
  padding: 3.75rem 1.75rem 1.75rem;
  border-radius: 16px;
  background:
    radial-gradient(ellipse at 50% 40%, var(--c-sand) 0%, var(--c-kraft) 75%, rgb(var(--c-bronze-rgb) / 0.55) 130%);
  border: 2px solid var(--c-bronze);
  box-shadow: var(--shadow-card);
}

/* Inner double line, like the frame printed on etiquette.webp */
.clipboard::before {
  content: '';
  position: absolute;
  inset: 8px;
  border: 4px double var(--c-bronze);
  border-radius: 11px;
  pointer-events: none;
}

/* Binder clip (pince.svg recoloured in ink), body overlapping the top edge */
.clipboard-clip {
  position: absolute;
  top: -92px;
  left: 50%;
  transform: translateX(-50%);
  width: 210px;
  height: 210px;
  z-index: 3;
  pointer-events: none;
  filter: drop-shadow(2px 4px 4px rgb(var(--c-ink-rgb) / 0.35));
}

/* Sheet of paper, aged like the labels: light centre, darker edges */
.board-form {
  position: relative;
  z-index: 2;
  background: radial-gradient(ellipse at center, var(--c-cream) 0%, var(--c-linen) 70%, var(--c-sand) 115%);
  border: 1px solid var(--c-kraft);
  border-radius: 2px;
  padding: 2.5rem 2.25rem 2rem;
  box-shadow: 1px 3px 6px rgb(var(--c-ink-rgb) / 0.25);
}

.form-header {
  text-align: center;
  padding-bottom: 0.85rem;
  margin-bottom: 1.5rem;
  border-bottom: 3px double var(--c-bronze);
}

.form-sub {
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 600;
  color: var(--c-navy);
}

.honeypot {
  position: absolute;
  left: -9999px;
  opacity: 0;
  pointer-events: none;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field-label {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--c-bronze);
}

/* Written-on-the-line fields */
.dotted-input {
  width: 100%;
  font-family: var(--font-mono);
  font-size: 1rem;
  color: var(--c-ink);
  background: transparent;
  border: none;
  border-bottom: 1.5px solid var(--c-bronze);
  border-radius: 0;
  padding: 0.4rem 0.2rem;
}

textarea.dotted-input {
  border: 1.5px solid var(--c-bronze);
  background: rgb(var(--c-cream-rgb) / 0.5);
  padding: 0.5rem;
}

.dotted-input:focus {
  outline: none;
  border-color: var(--c-navy);
  background: rgb(var(--c-cream-rgb) / 0.7);
}

.field-error {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--color-brick);
  font-weight: 600;
}

.consent-box {
  margin-top: 1.5rem;
  border: 1.5px dashed var(--c-bronze);
  border-radius: 2px;
  padding: 1rem;
  background: transparent;
}

.consent-legend {
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0 0.4rem;
}

.consent-options {
  display: flex;
  gap: 1.5rem;
  margin-top: 0.5rem;
}

.radio-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  cursor: pointer;
  min-height: 44px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 1.5rem;
}

.send-stamp-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 140px;
  height: 88px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  transform: rotate(-4deg);
  transition: transform var(--transition-fast);
}

.send-stamp-btn:hover:not(:disabled) {
  transform: rotate(0deg) scale(1.06);
}

.send-stamp-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
}

.send-stamp-text {
  position: relative;
  z-index: 2;
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-brick);
}

.form-status {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.9rem;
}

.form-status.success {
  background: rgb(var(--c-navy-rgb) / 0.12);
  color: var(--color-navy);
  border: 1px solid var(--color-navy);
}

.form-status.error {
  background: rgb(var(--c-brick-rgb) / 0.12);
  color: var(--color-brick);
  border: 1px solid var(--color-brick);
}

@media (max-width: 640px) {
  .clipboard {
    padding: 3.25rem 0.75rem 0.75rem;
  }

  .clipboard::before {
    inset: 5px;
  }

  .clipboard-clip {
    width: 160px;
    height: 160px;
    top: -70px;
  }

  .board-form {
    padding: 1.5rem 1.1rem;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
