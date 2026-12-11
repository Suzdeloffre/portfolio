<template>
  <section id="projects" class="projects-section">
    <div class="projects-container">
      <h2 class="section-title text-center mb-10">{{ t('projects.title') }}</h2>

      <!-- All project cards visible at once, so the visitor can compare
           them before choosing which one to open -->
      <ul class="projects-grid">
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
import ProjectModal from './ProjectModal.vue'

const { t, tm } = useI18n()
const projects = computed(() => tm('projects.items') || [])

const { isOpen, openModal, closeModal, trapFocus } = useModal()
const selectedProject = ref(null)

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

.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  list-style: none;
  padding: 0;
  margin: 0;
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
