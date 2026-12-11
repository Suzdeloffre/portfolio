<template>
  <!-- Compact project postcard (inspired by carte-postale-projet.svg).
       The whole card is clickable: the "Read more" button stretches over it
       (::after), so hover feedback only ever appears on something that acts. -->
  <article class="project-postcard">
    <header class="postcard-header" aria-hidden="true">
      <span class="postcard-lettering">{{ t('projects.postcard') }}</span>
      <img
        :src="$asset(`/img/${project.stamp || 'timbre'}.webp`)"
        alt=""
        width="120"
        height="150"
        loading="lazy"
        class="stamp-img"
      />
    </header>

    <div class="project-img-box">
      <img
        v-if="project.image && !imageBroken"
        :src="$asset(project.image)"
        alt=""
        loading="lazy"
        class="project-img"
        @error="imageBroken = true"
      />
      <div v-else class="img-placeholder project-img-placeholder" aria-hidden="true">
        <span class="placeholder-initial">{{ displayTitle.charAt(0) }}</span>
      </div>
    </div>

    <span class="project-dates">{{ project.dates }}</span>
    <h3 :id="titleId" class="project-title" :title="project.title">{{ displayTitle }}</h3>

    <p class="project-summary">{{ project.summary }}</p>

    <ul class="tech-list" :aria-label="t('projects.tech')">
      <li v-for="tech in project.tech" :key="tech" class="tech-pill">
        {{ tech }}
      </li>
    </ul>

    <button
      type="button"
      class="btn btn-brick read-more-btn"
      :aria-describedby="titleId"
      @click="$emit('open', project, $event.currentTarget)"
    >
      {{ t('projects.readMore') }}
    </button>
  </article>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
})

defineEmits(['open'])

const { t } = useI18n()

// Short title on the card; full title stays in the modal
const displayTitle = computed(() => props.project.shortTitle || props.project.title)
const titleId = computed(() => `card-title-${props.project.id}`)

const imageBroken = ref(false)
watch(() => props.project, () => { imageBroken.value = false })
</script>

<style scoped>
.project-postcard {
  --card-paper: var(--c-cream);
  --card-blue: var(--c-slate);

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  height: 100%;
  padding: 1rem 1.15rem 1.25rem;
  background:
    radial-gradient(ellipse at 85% 95%, rgb(var(--c-bronze-rgb) / 0.1), transparent 45%),
    radial-gradient(ellipse at 5% 0%, rgb(var(--c-bronze-rgb) / 0.07), transparent 40%),
    var(--card-paper);
  border: 1px solid rgb(var(--c-bronze-rgb) / 0.25);
  border-radius: 4px;
  box-shadow: 3px 6px 14px rgb(var(--c-ink-rgb) / 0.22);
  cursor: pointer;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

/* The card moves only because it is clickable as a whole (stretched button) */
.project-postcard:hover {
  transform: translateY(-4px);
  box-shadow: 5px 12px 24px rgb(var(--c-ink-rgb) / 0.3);
}

/* Visible focus on the whole card when its button is focused with the keyboard */
.project-postcard:has(.read-more-btn:focus-visible) {
  outline: 3px solid var(--color-brick);
  outline-offset: 4px;
}

.postcard-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid rgb(var(--c-slate-rgb) / 0.45);
}

.postcard-lettering {
  font-family: var(--font-title);
  font-style: italic;
  font-size: 1.6rem;
  line-height: 1;
  color: var(--card-blue);
  text-shadow: 1px 1px 0 rgb(var(--c-cream-rgb) / 0.6);
  align-self: flex-end;
}

/* Static decoration (never animated: it is not clickable on its own) */
.stamp-img {
  width: 58px;
  height: auto;
  transform: rotate(3deg);
  filter: drop-shadow(1px 2px 4px rgb(var(--c-ink-rgb) / 0.25));
}

.project-img-box {
  width: 100%;
  aspect-ratio: 16 / 10;
  border: 5px solid var(--c-cream);
  box-shadow: 0 2px 6px rgb(var(--c-ink-rgb) / 0.2);
  background: var(--c-cream);
}

.project-img,
.project-img-placeholder {
  width: 100%;
  height: 100%;
  /* contain: screenshots and diagrams are shown whole, never cropped */
  object-fit: contain;
  background: var(--c-cream);
  display: flex;
}

.placeholder-initial {
  font-family: var(--font-title);
  font-size: 3rem;
  color: var(--color-coffee);
  opacity: 0.55;
}

.project-dates {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--color-brick);
  font-weight: 600;
}

/* Title written on an "address line" */
.project-title {
  font-family: var(--font-title);
  font-weight: 600;
  font-size: 1.35rem;
  color: var(--color-navy);
  line-height: 1.15;
  padding-bottom: 0.3rem;
  border-bottom: 1px dashed rgb(var(--c-slate-rgb) / 0.7);
  overflow-wrap: anywhere;
}

.project-summary {
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--color-ink);
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  list-style: none;
}

.tech-pill {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  background: rgb(var(--c-cream-rgb) / 0.9);
  border: 1px solid var(--color-coffee);
  padding: 0.1rem 0.45rem;
  border-radius: 3px;
}

.read-more-btn {
  align-self: flex-start;
  margin-top: auto;
}

/* Stretch the button's click area over the whole card */
.read-more-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 4px;
}

/* A transform on the button would shrink the stretched area: the card moves instead */
.read-more-btn:hover {
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .project-postcard,
  .read-more-btn {
    transition: none;
  }

  .project-postcard:hover {
    transform: none;
  }
}
</style>
