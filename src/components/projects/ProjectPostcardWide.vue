<template>
  <!-- Large project postcard shown one at a time in the carousel
       (the compact ProjectPostcard is used in the "all projects" grid) -->
  <article class="project-postcard">
    <!-- Header band: the "Post Card" lettering has its own row -->
    <header class="postcard-header" aria-hidden="true">
      <span class="postcard-caption">{{ t('projects.cardLeft') }}</span>
      <span class="postcard-lettering">{{ t('projects.postcard') }}</span>
      <span class="postcard-caption caption-right">{{ t('projects.cardRight') }}</span>
    </header>

    <div class="postcard-body">
      <!-- Left: message side (preview + summary) -->
      <div class="postcard-message">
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

        <p class="project-summary">{{ project.summary }}</p>
      </div>

      <!-- Vertical divider like a real postcard -->
      <div class="postcard-divider" aria-hidden="true"></div>

      <!-- Right: address side (stamp, title, dates, tech, button) -->
      <div class="postcard-address">
        <div class="stamp-slot">
          <img
            :src="$asset(`/img/${project.stamp || 'timbre'}.webp`)"
            alt=""
            width="120"
            height="150"
            loading="lazy"
            aria-hidden="true"
            class="stamp-img"
          />
        </div>

        <span class="project-dates">{{ project.dates }}</span>
        <h3 :id="titleId" class="project-title" :title="project.title">{{ displayTitle }}</h3>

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
      </div>
    </div>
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
const titleId = computed(() => `wide-card-title-${props.project.id}`)

const imageBroken = ref(false)
watch(() => props.project, () => { imageBroken.value = false })
</script>

<style scoped>
.project-postcard {
  --card-paper: var(--c-cream);
  --card-blue: var(--c-slate);

  position: relative;
  width: 100%;
  max-width: 980px;
  margin: 0 auto;
  padding: 1.5rem 2rem 2rem;
  background:
    radial-gradient(ellipse at 85% 95%, rgb(var(--c-bronze-rgb) / 0.1), transparent 45%),
    radial-gradient(ellipse at 5% 0%, rgb(var(--c-bronze-rgb) / 0.07), transparent 40%),
    var(--card-paper);
  border: 1px solid rgb(var(--c-bronze-rgb) / 0.25);
  border-radius: 4px;
  box-shadow: 4px 8px 20px rgb(var(--c-ink-rgb) / 0.25);
}

/* Header row with the blue "Post Card" lettering */
.postcard-header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  gap: 1rem;
  padding-bottom: 0.6rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid rgb(var(--c-slate-rgb) / 0.45);
}

.postcard-lettering {
  font-family: var(--font-title);
  font-style: italic;
  font-size: clamp(1.9rem, 3.6vw, 2.6rem);
  line-height: 1;
  color: var(--card-blue);
  text-shadow: 1px 1px 0 rgb(var(--c-cream-rgb) / 0.6);
}

.postcard-caption {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--card-blue);
}

.caption-right {
  text-align: right;
}

.postcard-body {
  display: grid;
  grid-template-columns: 1fr 2px 1fr;
  gap: 1.75rem;
}

.postcard-divider {
  background: rgb(var(--c-slate-rgb) / 0.5);
  border-radius: 1px;
}

.postcard-message {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.project-img-box {
  width: 100%;
  aspect-ratio: 4 / 3;
  border: 6px solid var(--c-cream);
  box-shadow: 0 2px 8px rgb(var(--c-ink-rgb) / 0.2);
  transform: rotate(-1deg);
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
  font-size: 4rem;
  color: var(--color-coffee);
  opacity: 0.55;
}

.project-summary {
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--color-ink);
}

.postcard-address {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* Stamp: large, on its own line at the top right, never covering text */
.stamp-slot {
  display: flex;
  justify-content: flex-end;
}

.stamp-img {
  width: 120px;
  height: auto;
  transform: rotate(3deg);
  filter: drop-shadow(2px 3px 6px rgb(var(--c-ink-rgb) / 0.25));
}

.project-dates {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--color-brick);
  font-weight: 600;
}

/* Title written on an "address line" */
.project-title {
  font-family: var(--font-title);
  font-weight: 600;
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  color: var(--color-navy);
  line-height: 1.15;
  padding-bottom: 0.3rem;
  border-bottom: 1px dashed rgb(var(--c-slate-rgb) / 0.7);
  overflow-wrap: anywhere;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
}

.tech-pill {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  background: rgb(var(--c-cream-rgb) / 0.9);
  border: 1px solid var(--color-coffee);
  padding: 0.12rem 0.5rem;
  border-radius: 3px;
}

.read-more-btn {
  align-self: flex-start;
  margin-top: auto;
}

@media (max-width: 780px) {
  .project-postcard {
    padding: 1.25rem;
  }

  .postcard-header {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .postcard-caption {
    display: none;
  }

  .postcard-body {
    grid-template-columns: 1fr;
  }

  .postcard-divider {
    display: none;
  }

  /* On phones the address side (title) comes first */
  .postcard-address {
    order: -1;
  }

  .stamp-img {
    width: 84px;
  }
}
</style>
