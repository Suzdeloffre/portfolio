<template>
  <section id="projects" class="projects-section">
    <div class="projects-container">
      <h2 class="section-title text-center mb-10">{{ t('projects.title') }}</h2>

      <!-- Carousel viewport with keyboard & touch support -->
      <div
        class="carousel-wrapper"
        tabindex="0"
        role="region"
        aria-roledescription="carousel"
        :aria-label="t('projects.title')"
        @keydown.left.prevent="prevSlide"
        @keydown.right.prevent="nextSlide"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <div class="carousel-controls">
          <button
            type="button"
            class="stamp-nav-btn"
            :aria-label="`${t('projects.prev')} – ${t('projects.prevAria')}`"
            @click="prevSlide"
          >
            <img :src="$asset('/svg/stamp.svg')" alt="" width="110" height="72" aria-hidden="true" class="stamp-bg" />
            <span class="stamp-text">{{ t('projects.prev') }}</span>
          </button>

          <span class="carousel-counter" aria-live="polite">
            {{ currentIndex + 1 }} / {{ projects.length }}
          </span>

          <button
            type="button"
            class="stamp-nav-btn"
            :aria-label="`${t('projects.next')} – ${t('projects.nextAria')}`"
            @click="nextSlide"
          >
            <img :src="$asset('/svg/stamp.svg')" alt="" width="110" height="72" aria-hidden="true" class="stamp-bg" />
            <span class="stamp-text">{{ t('projects.next') }}</span>
          </button>
        </div>

        <!-- Active postcard -->
        <div class="carousel-stage">
          <ProjectPostcardWide
            v-if="currentProject"
            :project="currentProject"
            @open="handleOpenModal"
          />
        </div>

        <!-- Pagination dots -->
        <div class="pagination-dots" role="tablist" :aria-label="t('projects.selectAria')">
          <button
            v-for="(proj, idx) in projects"
            :key="proj.id"
            type="button"
            role="tab"
            :aria-selected="idx === currentIndex"
            :aria-label="proj.shortTitle || proj.title"
            class="dot-btn"
            :class="{ active: idx === currentIndex }"
            @click="currentIndex = idx"
          ></button>
        </div>
      </div>

      <!-- Button to show every project at once, as compact cards,
           so the visitor can compare them before choosing one -->
      <div class="show-all">
        <button
          type="button"
          class="btn btn-navy"
          :aria-expanded="showAll"
          aria-controls="projects-all"
          @click="showAll = !showAll"
        >
          {{ showAll ? t('projects.showLess') : t('projects.showAll') }}
        </button>
      </div>

      <ul v-show="showAll" id="projects-all" class="projects-grid">
        <li v-for="project in projects" :key="project.id" class="projects-grid-item">
          <ProjectPostcard :project="project" @open="handleOpenModal" />
        </li>
      </ul>
    </div>

    <ProjectModal
      :is-open="isOpen"
      :project="selectedProject"
      :trap-focus="trapFocus"
      @close="closeModal"
    />
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useModal } from '@/composables/useModal'
import ProjectPostcard from './ProjectPostcard.vue'
import ProjectPostcardWide from './ProjectPostcardWide.vue'
import ProjectModal from './ProjectModal.vue'

const { t, tm } = useI18n()
const projects = computed(() => tm('projects.items') || [])
const currentIndex = ref(0)
const currentProject = computed(() => projects.value[currentIndex.value])
const showAll = ref(false)

const { isOpen, openModal, closeModal, trapFocus } = useModal()
const selectedProject = ref(null)

let touchStartX = 0

function nextSlide() {
  if (!projects.value.length) return
  currentIndex.value = (currentIndex.value + 1) % projects.value.length
}

function prevSlide() {
  if (!projects.value.length) return
  currentIndex.value =
    (currentIndex.value - 1 + projects.value.length) % projects.value.length
}

function onTouchStart(e) {
  touchStartX = e.changedTouches[0].clientX
}

function onTouchEnd(e) {
  const diff = e.changedTouches[0].clientX - touchStartX
  if (Math.abs(diff) > 45) {
    if (diff < 0) nextSlide()
    else prevSlide()
  }
}

function handleOpenModal(project, triggerEl) {
  selectedProject.value = project
  openModal(triggerEl)
}
</script>

<style scoped>
.projects-section {
  padding: 4rem 1.5rem;
  background-color: transparent;
}

.projects-container {
  max-width: 1200px;
  margin: 0 auto;
}

.carousel-wrapper {
  max-width: 1020px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  outline: none;
}

.carousel-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

/* Stamp-shaped NEXT / PREV buttons with text centered inside */
.stamp-nav-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 76px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.stamp-nav-btn:hover {
  transform: scale(1.06) rotate(-2deg);
}

.stamp-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
}

.stamp-text {
  position: relative;
  z-index: 2;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.8rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-brick);
}

.carousel-counter {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-ink);
  background: rgb(var(--c-cream-rgb) / 0.88);
  padding: 0.3rem 0.75rem;
  border-radius: 4px;
}

.pagination-dots {
  display: flex;
  justify-content: center;
  gap: 0.65rem;
}

.dot-btn {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid var(--color-coffee);
  background: transparent;
  cursor: pointer;
  padding: 0;
  transition: background var(--transition-fast), transform var(--transition-fast);
}

.dot-btn.active {
  background: var(--color-brick);
  border-color: var(--color-brick);
  transform: scale(1.2);
}

.show-all {
  display: flex;
  justify-content: center;
  margin-top: 2.5rem;
}

/* All projects, as compact cards */
.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  list-style: none;
  padding: 0;
  margin: 2.5rem 0 0;
}

@media (min-width: 700px) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1080px) {
  .projects-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.projects-grid-item {
  display: flex;
}

.projects-grid-item > * {
  flex: 1;
}
</style>
