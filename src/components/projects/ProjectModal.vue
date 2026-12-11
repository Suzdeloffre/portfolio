<template>
  <!-- Accessible project detail modal -->
  <Teleport to="body">
    <div
      v-if="isOpen && project"
      class="modal-backdrop"
      @click.self="handleClose"
      @keydown.escape="handleEscape"
      @keydown="trapFocus"
    >
      <div
        ref="dialogEl"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`modal-title-${project.id}`"
        class="modal-dialog"
      >
        <header class="modal-header">
          <div>
            <span class="modal-dates">{{ project.dates }}</span>
            <h2 :id="`modal-title-${project.id}`" class="modal-title">
              {{ project.title }}
            </h2>
            <!-- Only personal projects have a repo; EFS projects have no link on purpose -->
            <a
              v-if="project.lien"
              :href="project.lien"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-brick repo-link"
            >
              {{ t('projects.repoLink') }} ↗
            </a>
          </div>

          <button
            type="button"
            class="close-btn"
            :aria-label="t('projects.close')"
            @click="handleClose"
          >
            ✕
          </button>
        </header>

        <!-- Table of contents: jumps to each section inside the modal -->
        <nav
          v-if="tocItems.length > 1"
          ref="tocEl"
          class="modal-toc"
          :aria-labelledby="`toc-label-${project.id}`"
        >
          <span :id="`toc-label-${project.id}`" class="toc-label">{{ t('projects.toc') }}</span>
          <ul class="toc-list">
            <li v-for="item in tocItems" :key="item.key">
              <a
                :href="`#${sectionId(item.key)}`"
                class="toc-link"
                @click.prevent="scrollToSection(item.key)"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </nav>

        <div class="modal-body">
          <!-- Tech tags -->
          <section
            v-if="project.tech?.length"
            :id="sectionId('tech')"
            class="modal-block"
            :aria-labelledby="headingId('tech')"
          >
            <h3 :id="headingId('tech')" class="block-label" tabindex="-1">{{ t('projects.tech') }}</h3>
            <ul class="tech-list">
              <li v-for="tech in project.tech" :key="tech" class="tech-pill">
                {{ tech }}
              </li>
            </ul>
          </section>

          <!-- Sections, in the order of projects.md. Empty sections are hidden. -->
          <section
            v-for="section in sections"
            :id="sectionId(section.key)"
            :key="section.key"
            class="modal-block"
            :class="{ wide: section.wide }"
            :aria-labelledby="headingId(section.key)"
          >
            <h3 :id="headingId(section.key)" class="block-label" tabindex="-1">{{ section.label }}</h3>

            <p v-if="section.type === 'text'" class="block-text">{{ section.value }}</p>

            <ul v-else-if="section.type === 'list'" class="block-list">
              <li v-for="(item, i) in section.value" :key="i">{{ item }}</li>
            </ul>

            <ul v-else-if="section.type === 'tags'" class="tech-list">
              <li v-for="item in section.value" :key="item" class="tech-pill">{{ item }}</li>
            </ul>

            <dl v-else-if="section.type === 'defis'" class="defis-list">
              <div v-for="(d, i) in section.value" :key="i" class="defi">
                <dt><strong>{{ t('projects.problemLabel') }} :</strong> {{ d.probleme }}</dt>
                <dd v-if="d.solution"><strong>{{ t('projects.solutionLabel') }} :</strong> {{ d.solution }}</dd>
              </div>
            </dl>
          </section>

          <!-- Traces: real image when the file exists, otherwise a labelled placeholder -->
          <section
            v-if="traces.length"
            :id="sectionId('traces')"
            class="modal-block wide"
            :aria-labelledby="headingId('traces')"
          >
            <h3 :id="headingId('traces')" class="block-label" tabindex="-1">{{ t('projects.sections.traces') }}</h3>
            <div class="traces-gallery">
              <figure v-for="(trace, i) in traces" :key="i" class="trace-card">
                <!-- Click to see the image full size (code and diagrams are unreadable as thumbnails) -->
                <button
                  v-if="trace.src && trace.src !== 'placeholder' && !brokenTraces.has(i)"
                  type="button"
                  class="trace-zoom-btn"
                  :aria-label="`${t('projects.zoom')} : ${trace.alt}`"
                  @click="openZoom(trace, $event.currentTarget)"
                >
                  <img
                    :src="$asset(trace.src)"
                    :alt="trace.alt"
                    loading="lazy"
                    class="trace-img"
                    @error="markBroken(i)"
                  />
                </button>
                <div v-else class="img-placeholder trace-placeholder" aria-hidden="true"></div>
                <figcaption class="trace-caption">{{ trace.label || trace.alt }}</figcaption>
              </figure>
            </div>
          </section>
        </div>
      </div>

      <!-- Enlarged trace -->
      <div
        v-if="zoomed"
        class="zoom-overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="zoomed.alt"
        @click="closeZoom"
      >
        <figure class="zoom-figure" @click.stop>
          <img :src="$asset(zoomed.src)" :alt="zoomed.alt" class="zoom-img" />
          <figcaption class="zoom-caption">{{ zoomed.alt }}</figcaption>
        </figure>
        <button
          ref="zoomCloseBtn"
          type="button"
          class="close-btn zoom-close"
          :aria-label="t('projects.close')"
          @click.stop="closeZoom"
        >
          ✕
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, reactive, ref, watch, nextTick, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useReducedMotion } from '@/composables/useReducedMotion'

const props = defineProps({
  isOpen: { type: Boolean, required: true },
  project: { type: Object, default: null },
  trapFocus: { type: Function, required: true }
})

const emit = defineEmits(['close'])
const { t } = useI18n()

const isFilled = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v && String(v).trim()))

// Builds the list of sections to show. Supports the projects.md structure
// (resume, contexte, objectifs...) and the older one (context, problem...).
const sections = computed(() => {
  const p = props.project
  if (!p) return []
  const d = p.details || {}
  const s = (key) => t(`projects.sections.${key}`)

  const list = 'contexte' in d || 'resume' in d
    ? [
        { key: 'resume', label: s('resume'), type: 'text', value: d.resume || p.summary, wide: true },
        { key: 'contexte', label: s('contexte'), type: 'text', value: d.contexte },
        { key: 'objectifs', label: s('objectifs'), type: 'list', value: d.objectifs },
        { key: 'fonctionnalites', label: s('fonctionnalites'), type: 'list', value: d.fonctionnalites, wide: true },
        { key: 'defis', label: s('defis'), type: 'defis', value: d.defis, wide: true },
        { key: 'role', label: s('role'), type: 'text', value: d.role },
        { key: 'competences', label: s('competences'), type: 'tags', value: p.competences },
        { key: 'evolutions', label: s('evolutions'), type: 'text', value: d.evolutions, wide: true }
      ]
    : [
        { key: 'resume', label: s('resume'), type: 'text', value: p.summary, wide: true },
        { key: 'context', label: t('projects.context'), type: 'text', value: d.context },
        { key: 'problem', label: t('projects.problem'), type: 'text', value: d.problem },
        { key: 'solution', label: t('projects.solution'), type: 'text', value: d.solution },
        { key: 'difficulties', label: t('projects.difficulties'), type: 'text', value: d.difficulties },
        { key: 'learnings', label: t('projects.learnings'), type: 'text', value: d.learnings },
        { key: 'critique', label: t('projects.critique'), type: 'text', value: d.critique }
      ]

  return list.filter((sec) => isFilled(sec.value))
})

const traces = computed(() => props.project?.details?.traces || [])

// Table of contents: every section actually shown, in display order
const tocItems = computed(() => {
  const p = props.project
  if (!p) return []
  const items = []
  if (p.tech?.length) items.push({ key: 'tech', label: t('projects.tech') })
  sections.value.forEach((sec) => items.push({ key: sec.key, label: sec.label }))
  if (traces.value.length) items.push({ key: 'traces', label: t('projects.sections.traces') })
  return items
})

const sectionId = (key) => `project-${props.project?.id}-${key}`
const headingId = (key) => `${sectionId(key)}-title`

const dialogEl = ref(null)
const tocEl = ref(null)
const { prefersReduced } = useReducedMotion()

// Scrolls the modal (not the page) to a section, below the sticky contents bar,
// then moves keyboard focus to its heading.
function scrollToSection(key) {
  const dialog = dialogEl.value
  const target = document.getElementById(sectionId(key))
  if (!dialog || !target) return
  const tocHeight = tocEl.value ? tocEl.value.offsetHeight : 0
  const top =
    dialog.scrollTop +
    target.getBoundingClientRect().top -
    dialog.getBoundingClientRect().top -
    tocHeight -
    12
  dialog.scrollTo({ top: Math.max(0, top), behavior: prefersReduced.value ? 'auto' : 'smooth' })
  document.getElementById(headingId(key))?.focus({ preventScroll: true })
}

// Indexes of traces whose image file is missing
const brokenTraces = reactive(new Set())
function markBroken(i) {
  brokenTraces.add(i)
}
watch(() => props.project, () => brokenTraces.clear())

// Enlarged trace (null when closed); focus returns to the thumbnail on close
const zoomed = ref(null)
const zoomCloseBtn = ref(null)
let zoomTrigger = null

async function openZoom(trace, trigger) {
  zoomTrigger = trigger
  zoomed.value = trace
  await nextTick()
  zoomCloseBtn.value?.focus()
}

function closeZoom() {
  zoomed.value = null
  nextTick(() => zoomTrigger?.focus())
}

// Escape closes the zoom first, then the project window
function handleEscape() {
  if (zoomed.value) closeZoom()
  else handleClose()
}

function handleClose() {
  emit('close')
}

// Lock background scroll while modal is open
watch(
  () => props.isOpen,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  }
)

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgb(var(--c-ink-rgb) / 0.65);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.modal-dialog {
  width: 100%;
  max-width: 820px;
  max-height: 90vh;
  overflow-y: auto;
  background: var(--color-parchment);
  border: 2px solid var(--color-coffee);
  border-radius: 8px;
  box-shadow: 0 16px 40px rgb(var(--c-ink-rgb) / 0.35);
  padding: 2rem;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  border-bottom: 2px dashed var(--color-coffee);
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
}

.modal-dates {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--color-brick);
  font-weight: 600;
}

.modal-title {
  font-family: var(--font-title);
  font-weight: 600;
  font-size: clamp(1.35rem, 2.8vw, 1.85rem);
  color: var(--color-navy);
  line-height: 1.1;
}

.repo-link {
  margin-top: 0.75rem;
  text-decoration: none;
}

.close-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-old-paper);
  border: 1.5px solid var(--color-coffee);
  border-radius: 50%;
  font-size: 1.1rem;
  color: var(--color-ink);
  cursor: pointer;
  flex-shrink: 0;
}

.close-btn:hover,
.close-btn:focus-visible {
  background: var(--color-brick);
  color: var(--c-cream);
}

/* Sticky table of contents, always reachable while reading */
.modal-toc {
  position: sticky;
  top: -2rem; /* the dialog's top padding: sticks flush to its top edge */
  z-index: 5;
  margin: -0.5rem -2rem 1.25rem;
  padding: 0.75rem 2rem;
  background: var(--color-parchment);
  border-bottom: 1px solid rgb(var(--c-bronze-rgb) / 0.35);
  box-shadow: 0 6px 8px -6px rgb(var(--c-ink-rgb) / 0.25);
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
}

.toc-label {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-brick);
  flex-shrink: 0;
}

.toc-list {
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.toc-link {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--color-navy);
  text-decoration: underline;
  text-underline-offset: 3px;
  padding: 0.2rem 0.5rem;
  border: 1px solid rgb(var(--c-bronze-rgb) / 0.35);
  border-radius: 3px;
  background: rgb(var(--c-linen-rgb) / 0.5);
  cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast);
}

.toc-link:hover,
.toc-link:focus-visible {
  background: var(--color-navy);
  color: var(--c-cream);
}

.toc-link:focus-visible {
  outline: 3px solid var(--color-brick);
  outline-offset: 2px;
}

/* Headings receive focus after a jump: no ring for that programmatic focus */
.block-label:focus {
  outline: none;
}

.modal-body {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.modal-body > .modal-block:first-child,
.modal-block.wide {
  grid-column: 1 / -1;
}

.block-text {
  white-space: pre-line;
}

.block-list {
  list-style: disc;
  padding-left: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.95rem;
  line-height: 1.55;
}

.defis-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  font-size: 0.95rem;
  line-height: 1.55;
}

.defi {
  border-left: 3px solid var(--color-brick);
  padding-left: 0.75rem;
}

.defi dd {
  margin: 0.2rem 0 0;
}


.modal-block {
  background: rgb(var(--c-linen-rgb) / 0.5);
  border: 1px solid rgb(var(--c-bronze-rgb) / 0.25);
  border-radius: 4px;
  padding: 1rem;
}

.block-label {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-navy);
  margin-bottom: 0.4rem;
}

.modal-block p {
  font-size: 0.95rem;
  line-height: 1.6;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
}

.tech-pill {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  background: var(--color-parchment);
  border: 1px solid var(--color-coffee);
  padding: 0.2rem 0.6rem;
  border-radius: 3px;
}

.traces-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.trace-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.trace-zoom-btn {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid rgb(var(--c-bronze-rgb) / 0.3);
  border-radius: 3px;
  background: var(--c-cream);
  cursor: zoom-in;
  transition: box-shadow var(--transition-fast), transform var(--transition-fast);
}

.trace-zoom-btn:hover,
.trace-zoom-btn:focus-visible {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

/* contain: diagrams and code are shown whole, not cropped */
.trace-img {
  display: block;
  width: 100%;
  height: 150px;
  object-fit: contain;
  padding: 4px;
}

.zoom-overlay {
  position: fixed;
  inset: 0;
  z-index: 260;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3.5rem 1rem 1rem;
  background: rgb(var(--c-ink-rgb) / 0.88);
  cursor: zoom-out;
}

.zoom-figure {
  max-width: min(1200px, 100%);
  max-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  cursor: default;
}

.zoom-img {
  max-width: 100%;
  max-height: calc(100vh - 9rem);
  object-fit: contain;
  background: var(--c-cream);
  border-radius: 3px;
  box-shadow: 0 10px 30px rgb(var(--c-ink-rgb) / 0.5);
}

.zoom-caption {
  color: var(--c-cream);
  font-size: 0.9rem;
  text-align: center;
}

.zoom-close {
  position: fixed;
  top: 0.75rem;
  right: 0.75rem;
}

.trace-placeholder {
  height: 150px;
}

.trace-caption {
  font-size: 0.82rem;
  line-height: 1.35;
}

@media (prefers-reduced-motion: reduce) {
  .trace-zoom-btn,
  .toc-link {
    transition: none;
  }

  .trace-zoom-btn:hover,
  .trace-zoom-btn:focus-visible {
    transform: none;
  }
}

@media (max-width: 640px) {
  .modal-backdrop {
    padding: 0;
  }

  /* One scrollable row on phones so the bar stays small */
  .modal-toc {
    top: -1.25rem;
    margin: -0.25rem -1.25rem 1rem;
    padding: 0.6rem 1.25rem;
  }

  .toc-list {
    flex-wrap: nowrap;
    overflow-x: auto;
  }

  .toc-link {
    white-space: nowrap;
  }

  .modal-body {
    grid-template-columns: 1fr;
  }

  .modal-dialog {
    max-height: 100vh;
    height: 100vh;
    border-radius: 0;
    padding: 1.25rem;
  }
}
</style>
