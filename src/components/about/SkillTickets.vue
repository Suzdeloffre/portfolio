<template>
  <section id="skills" class="skills-section">
    <div class="skills-container">
      <h2 class="section-title text-center mb-4">{{ t('skills.title') }}</h2>
      <p class="skills-hint text-center mb-10">{{ t('skills.hint') }}</p>

      <div class="tickets-list">
        <!-- Each category is a train ticket rebuilt in CSS (so it can grow without being stretched) -->
        <article
          v-for="cat in categories"
          :key="cat.id"
          class="train-ticket"
        >
          <!-- Left: category name in the green double frame (where the train used to be) -->
          <h3 class="ticket-vignette">
            <span class="vignette-inner">
              <span class="banner-small">{{ t('skills.voyage') }}</span>
              <span class="banner-dest">{{ cat.label }}</span>
            </span>
          </h3>

          <!-- Right: skills table, with the train drawn faintly underneath -->
          <div class="ticket-board">
            <table class="skills-table">
              <thead>
                <tr>
                  <th scope="col">{{ t('skills.colSkill') }}</th>
                  <th scope="col">{{ t('skills.colUsedIn') }}</th>
                  <th scope="col" class="col-level">{{ t('skills.colLevel') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="skill in cat.skills"
                  :key="skill.name"
                  class="skill-row"
                >
                  <td class="skill-name">{{ skill.name }}</td>
                  <td class="skill-used">
                    <!-- Each project is a real button that opens its project window -->
                    <ul v-if="skillProjects(skill).length" class="project-chips">
                      <li v-for="proj in skillProjects(skill)" :key="proj.id">
                        <button
                          type="button"
                          class="project-chip"
                          :aria-label="t('skills.openProject', { name: proj.shortTitle || proj.title })"
                          @click="openProject(proj, $event.currentTarget)"
                        >
                          {{ proj.shortTitle || proj.title }}
                        </button>
                      </li>
                    </ul>
                    <span v-if="skill.usedIn" class="used-in-text">{{ skill.usedIn }}</span>
                  </td>
                  <td class="skill-level-cell">
                    <span
                      class="skill-level"
                      :class="levelClass(skill.level)"
                    >
                      {{ levels[skill.level] || skill.level }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </div>

    <!-- Same project window as in the Projects section -->
    <ProjectModal
      :is-open="isOpen"
      :project="selectedProject"
      :trap-focus="trapFocus"
      @close="closeModal"
    />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useModal } from '@/composables/useModal'
import ProjectModal from '@/components/projects/ProjectModal.vue'

const { t, tm } = useI18n()
const categories = computed(() => tm('skills.categories'))
const levels = computed(() => tm('skills.levels'))

// Projects by id, to turn each skill's "projects" list into clickable chips
const projectsById = computed(() => {
  const items = tm('projects.items') || []
  return Object.fromEntries(items.map((p) => [p.id, p]))
})

function skillProjects(skill) {
  return (skill.projects || []).map((id) => projectsById.value[id]).filter(Boolean)
}

const { isOpen, openModal, closeModal, trapFocus } = useModal()
const selectedProject = ref(null)

function openProject(project, trigger) {
  selectedProject.value = project
  openModal(trigger)
}

function levelClass(level) {
  const normalized = level
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
  return `level-${normalized}`
}
</script>

<style scoped>
.skills-section {
  padding: 3.5rem 1.5rem;
  background-color: transparent;
}

.skills-container {
  max-width: var(--max-width);
  margin: 0 auto;
}

.tickets-list {
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

/* Colours picked from ticket-train.svg */
.train-ticket {
  --ticket-paper: var(--c-linen);
  --ticket-green: var(--c-sage);
  --ticket-green-light: var(--c-kraft);
  --notch: 18px;

  position: relative;
  display: grid;
  grid-template-columns: minmax(200px, 300px) 1fr;
  gap: 1.75rem;
  align-items: stretch;
  padding: 1.5rem 2.25rem;
  background: var(--ticket-paper);
  border-radius: 14px;
  /* Half-circle notches on the left and right edges, like the original ticket */
  -webkit-mask:
    radial-gradient(circle var(--notch) at 0 50%, transparent 98%, var(--c-ink)) left / 51% 100% no-repeat,
    radial-gradient(circle var(--notch) at 100% 50%, transparent 98%, var(--c-ink)) right / 51% 100% no-repeat;
  mask:
    radial-gradient(circle var(--notch) at 0 50%, transparent 98%, var(--c-ink)) left / 51% 100% no-repeat,
    radial-gradient(circle var(--notch) at 100% 50%, transparent 98%, var(--c-ink)) right / 51% 100% no-repeat;
  filter: drop-shadow(3px 6px 12px rgb(var(--c-ink-rgb) / 0.22));
}

.train-ticket:nth-child(even) {
  transform: rotate(0.6deg);
}

.train-ticket:nth-child(odd) {
  transform: rotate(-0.6deg);
}

/* Category name in the same frame as the train image it replaces:
   dark green line, pale green line, dark green line, with scooped corners.
   Each layer is cut by the same corner circles (--o = its inset), so the
   lines follow the curve of the corners. */
.ticket-vignette {
  --r: 16px; /* corner scoop radius */
  --o: 0px;
  --frame-pale: color-mix(in srgb, var(--ticket-green) 40%, var(--c-cream));

  position: relative;
  isolation: isolate;
  align-self: center;
  padding: 9px;
  background: var(--ticket-green);
}

.ticket-vignette::before,
.ticket-vignette::after {
  content: '';
  position: absolute;
  z-index: -1;
}

.ticket-vignette::before {
  --o: 3px;
  inset: 3px;
  background: var(--frame-pale);
}

.ticket-vignette::after {
  --o: 7px;
  inset: 7px;
  background: var(--ticket-green);
}

.vignette-inner {
  --o: 9px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 132px;
  padding: 1.25rem 1.25rem;
  background: var(--c-cream); /* sage on cream = 5.1:1 */
  text-align: center;
}

.ticket-vignette,
.ticket-vignette::before,
.ticket-vignette::after,
.vignette-inner {
  --c: calc(var(--r) + var(--o));
  --n: calc(-1 * var(--o));
  --p: calc(100% + var(--o));
  -webkit-mask:
    radial-gradient(circle at var(--n) var(--n), #0000 var(--c), #000 calc(var(--c) + 0.5px)) top left / 51% 51% no-repeat,
    radial-gradient(circle at var(--p) var(--n), #0000 var(--c), #000 calc(var(--c) + 0.5px)) top right / 51% 51% no-repeat,
    radial-gradient(circle at var(--n) var(--p), #0000 var(--c), #000 calc(var(--c) + 0.5px)) bottom left / 51% 51% no-repeat,
    radial-gradient(circle at var(--p) var(--p), #0000 var(--c), #000 calc(var(--c) + 0.5px)) bottom right / 51% 51% no-repeat;
  mask:
    radial-gradient(circle at var(--n) var(--n), #0000 var(--c), #000 calc(var(--c) + 0.5px)) top left / 51% 51% no-repeat,
    radial-gradient(circle at var(--p) var(--n), #0000 var(--c), #000 calc(var(--c) + 0.5px)) top right / 51% 51% no-repeat,
    radial-gradient(circle at var(--n) var(--p), #0000 var(--c), #000 calc(var(--c) + 0.5px)) bottom left / 51% 51% no-repeat,
    radial-gradient(circle at var(--p) var(--p), #0000 var(--c), #000 calc(var(--c) + 0.5px)) bottom right / 51% 51% no-repeat;
}

.banner-small {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ticket-green);
}

.banner-dest {
  font-family: var(--font-title);
  font-style: italic;
  font-size: clamp(1.3rem, 2.2vw, 1.7rem);
  line-height: 1.15;
  color: var(--color-navy);
}

/* The train image sits under the table, faded */
.ticket-board {
  position: relative;
  isolation: isolate;
  align-self: center;
}

.ticket-board::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: url('/svg/train-vignette.svg') center / cover no-repeat;
  opacity: 0.5;
  pointer-events: none;
}

/* Table styled like the ticket grid */
.skills-table {
  width: 100%;
  border-collapse: collapse;
  border: 2px solid var(--ticket-green);
  /* light veil so the faded train shows through while text stays readable */
  background: rgb(var(--c-linen-rgb) / 0.45);
}

.skills-table th {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-align: left;
  color: var(--c-cream); /* cream on sage = 5.1:1 */
  background: var(--ticket-green);
  padding: 0.4rem 0.75rem;
}

.skills-table th.col-level {
  text-align: right;
}

.skill-row {
  border-bottom: 1px solid var(--ticket-green-light);
}

.skill-row:last-child {
  border-bottom: none;
}

.skill-name {
  padding: 0.45rem 0.75rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-ink);
  border-right: 1px solid var(--ticket-green-light);
}

.skill-used {
  padding: 0.35rem 0.75rem;
  border-right: 1px solid var(--ticket-green-light);
  font-size: 0.85rem;
}

.project-chips {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
  margin-right: 0.4rem;
}

/* Clickable: clear hover + focus, pointer cursor */
.project-chip {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-navy);
  background: var(--c-cream);
  border: 1px solid var(--color-navy);
  border-radius: 999px;
  padding: 0.15rem 0.6rem;
  min-height: 28px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.project-chip:hover {
  color: var(--c-cream);
  background: var(--color-navy);
}

.project-chip:focus-visible {
  outline: 3px solid var(--color-brick);
  outline-offset: 2px;
}

.used-in-text {
  font-style: italic;
  color: var(--color-ink);
}

.skills-hint {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--color-coffee);
}

.skill-level-cell {
  padding: 0.45rem 0.75rem;
  text-align: right;
  white-space: nowrap;
}

.skill-level {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  padding: 0.15rem 0.55rem;
  border-radius: 3px;
  border: 1px solid currentColor;
}

.level-tres-bon,
.level-maitrise,
.level-very-good,
.level-proficient {
  color: var(--c-cream);
  background: var(--color-navy);
  border-color: var(--color-navy);
}

.level-bon {
  color: var(--color-navy);
  background: var(--c-cream); /* 6.9:1 */
}

.level-moyen {
  color: var(--color-coffee);
  background: var(--c-cream); /* 6.9:1 */
}

.level-notions,
.level-basics,
.level-novice {
  color: var(--color-brick);
  background: var(--c-cream); /* 4.6:1 */
}

@media (max-width: 720px) {
  .train-ticket {
    /* minmax(0, …) lets the column shrink, so nothing gets cut by the mask */
    grid-template-columns: minmax(0, 1fr);
    padding: 1.25rem 1.5rem;
    transform: none !important;
  }

  .vignette-inner {
    min-height: auto;
  }

  /* Each skill row becomes a small card: name + level on top, projects below */
  .skills-table,
  .skills-table tbody {
    display: block;
  }

  /* Column headers hidden visually, kept for screen readers */
  .skills-table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .skill-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      'name level'
      'used used';
    align-items: center;
    column-gap: 0.5rem;
    padding: 0.6rem 0.75rem;
  }

  .ticket-board {
    min-width: 0;
  }

  .skill-name {
    grid-area: name;
    padding: 0;
    border-right: none;
    overflow-wrap: anywhere;
  }

  .project-chip {
    max-width: 100%;
    overflow-wrap: anywhere;
  }

  .skill-level-cell {
    grid-area: level;
    padding: 0;
  }

  .skill-used {
    grid-area: used;
    padding: 0.4rem 0 0;
    border-right: none;
  }

  .skill-used:empty {
    display: none;
  }
}
</style>
