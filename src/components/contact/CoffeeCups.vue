<template>
  <div class="cups-section">
    <p class="cups-hint">{{ t('contact.cupsHint') }}</p>

    <div class="cups-grid">
      <div
        v-for="cup in cups"
        :key="cup.id"
        class="cup-wrapper"
      >
        <button
          type="button"
          class="cup-btn"
          :class="{ zoomed: activeCup?.id === cup.id }"
          :aria-expanded="activeCup?.id === cup.id"
          :aria-label="`${cup.label} : ${cup.value}`"
          @click="selectCup(cup)"
        >
          <!-- Side-view coffee cup SVG -->
          <div class="cup-shape">
            <img
              :src="$asset('/svg/tasse-cafe.svg')"
              alt=""
              width="140"
              height="140"
              loading="lazy"
              aria-hidden="true"
              class="cup-svg"
            />
            <span class="cup-tag">{{ cup.label }}</span>
          </div>
        </button>
      </div>
    </div>

    <!-- Top-down coffee zoom overlay -->
    <Teleport to="body">
      <div
        v-if="activeCup"
        class="cup-modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="activeCup.label"
        @click.self="activeCup = null"
        @keydown.escape="activeCup = null"
      >
        <div class="cup-top-view">
          <div class="coffee-surface">
            <p class="coffee-label">{{ activeCup.label }}</p>
            <p class="coffee-value">{{ activeCup.value }}</p>

            <div class="coffee-actions">
              <a
                v-if="activeCup.href"
                :href="$asset(activeCup.href)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-brick"
              >
                {{ t('contact.open') }}
              </a>
              <button type="button" class="btn btn-navy" @click="copyValue(activeCup.value)">
                {{ copied ? t('contact.copied') : t('contact.copy') }}
              </button>
              <button type="button" class="btn btn-brick" @click="activeCup = null">
                {{ t('projects.close') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
const cups = computed(() => tm('contact.cups') || [])
const activeCup = ref(null)
const copied = ref(false)

function selectCup(cup) {
  copied.value = false
  activeCup.value = cup
}

async function copyValue(val) {
  try {
    await navigator.clipboard.writeText(val)
    copied.value = true
  } catch {
    copied.value = false
  }
}
</script>

<style scoped>
.cups-section {
  text-align: center;
}

.cups-hint {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--color-coffee);
  margin-bottom: 1.5rem;
}

.cups-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.75rem;
}

.cup-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
}

.cup-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  transition: transform var(--transition-fast);
}

.cup-btn:hover {
  transform: translateY(-4px) scale(1.03);
}

.cup-shape {
  position: relative;
  width: 145px;
  height: 145px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.cup-svg {
  width: 120px;
  height: auto;
  filter: drop-shadow(3px 5px 10px rgb(var(--c-ink-rgb) / 0.25));
}

.cup-tag {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--color-navy);
  background: rgb(var(--c-cream-rgb) / 0.9);
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  border: 1px solid rgb(var(--c-bronze-rgb) / 0.3);
  margin-top: -0.4rem;
}

/* Top-down coffee cup zoom modal */
.cup-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 220;
  background: rgb(var(--c-ink-rgb) / 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.cup-top-view {
  width: 340px;
  height: 340px;
  max-width: 92vw;
  max-height: 92vw;
  border-radius: 50%;
  background: var(--color-old-paper);
  border: 10px solid var(--c-cream);
  box-shadow: 0 18px 45px rgb(var(--c-ink-rgb) / 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.coffee-surface {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--c-ink);
  color: var(--color-parchment);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 1.25rem;
  text-align: center;
}

.coffee-label {
  font-family: var(--font-title);
  font-style: italic;
  font-size: 1.5rem;
  color: var(--color-old-paper);
}

.coffee-value {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  word-break: break-all;
}

.coffee-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 0.4rem;
}
</style>
