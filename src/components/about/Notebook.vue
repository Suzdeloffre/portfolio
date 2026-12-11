<template>
  <section id="about" class="about-section">
    <div class="about-container">
      <h2 class="section-title text-center mb-10">{{ t('about.title') }}</h2>

      <div class="notebook-grid">
        <!-- Horizontal ruled notebook page: photo on the left, text written on the lines -->
        <article class="spiral-notebook">
          <div class="notebook-page">
            <div class="notebook-top-row">
              <!-- Presentation photo on the notebook -->
              <figure class="notebook-photo-card">
                <img
                  :src="$asset('/img/scotch.webp')"
                  alt=""
                  width="72"
                  height="74"
                  loading="lazy"
                  aria-hidden="true"
                  class="scotch-tape"
                />
                <img
                  :src="$asset('/img/photo-presentation.webp')"
                  :alt="t('hero.name')"
                  width="200"
                  height="300"
                  loading="lazy"
                  class="notebook-photo"
                />
              </figure>

              <div class="notebook-text">
                <p class="notebook-intro">{{ t('about.intro') }}</p>
                <!-- The internship sentence is shown in bold -->
                <p class="notebook-intro"><strong>{{ t('about.internship') }}</strong>{{ t('about.internshipEnd') }}</p>
                <p class="notebook-intro">{{ t('about.introEnd') }}</p>

                <!-- Tech watch & languages, also written on the lines -->
                <h3 class="watch-title">{{ t('about.watchTitle') }}</h3>
                <ul class="watch-list">
                  <li v-for="source in watchSources" :key="source.title">
                    <span class="watch-item-title">{{ source.title }}</span> — {{ source.detail }}
                    <span class="watch-links">
                      {{ t('about.watchLinksLabel') }} :
                      <template v-for="(link, i) in source.links" :key="link.href">
                        <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a><span v-if="i < source.links.length - 1" aria-hidden="true"> · </span>
                      </template>
                    </span>
                  </li>
                </ul>

                <h3 class="watch-title">{{ t('about.languagesTitle') }}</h3>
                <p class="lang-line">{{ aboutLanguages.join(' · ') }}</p>
              </div>
            </div>
          </div>
        </article>

        <!-- Right column: 3 blank postcards (CV, Soft Skills, Hobbies/Interests) -->
        <div class="about-side">
          <!-- 1. Download CV Postcard -->
          <div class="mini-postcard cv-postcard">
            <img
              :src="$asset('/svg/timbre.svg')"
              alt=""
              width="58"
              height="58"
              loading="lazy"
              aria-hidden="true"
              class="mini-stamp"
            />
            <a :href="$asset(cvHref)" download class="btn btn-brick">
              {{ t('about.cvLabel') }}
            </a>
          </div>

          <!-- 2. Soft Skills Postcard -->
          <div class="mini-postcard soft-postcard">
            <h3 class="mini-title">{{ t('about.softSkillsTitle') }}</h3>
            <ul class="soft-list">
              <li v-for="skill in softSkills" :key="skill" class="soft-tag">
                {{ skill }}
              </li>
            </ul>
          </div>

          <!-- 3. Hobbies / Interests Postcard -->
          <div class="mini-postcard hobbies-postcard">
            <h3 class="mini-title">{{ t('about.hobbiesTitle') }}</h3>
            <div class="hobbies-list">
              <div
                v-for="hobby in hobbies"
                :key="hobby.label"
                class="hobby-item"
              >
                <span class="hobby-emoji" aria-hidden="true">{{ hobby.emoji }}</span>
                <div>
                  <h4 class="hobby-name">{{ hobby.label }}</h4>
                  <p class="hobby-detail">{{ hobby.detail }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm, locale } = useI18n()

const watchSources = computed(() => tm('about.watchSources'))
const aboutLanguages = computed(() => tm('about.languages'))
const softSkills = computed(() => tm('about.softSkills'))
const hobbies = computed(() => tm('about.hobbies'))
const cvHref = computed(() => (locale.value === 'en' ? '/cv/CV_Suzanne_Deloffre_EN.pdf' : '/cv/CV_Suzanne_Deloffre_FR.pdf'))
</script>

<style scoped>
.about-section {
  position: relative;
  padding: 5rem 1.5rem 3rem;
  background-color: transparent;
}

.about-container {
  position: relative;
  z-index: 1;
  max-width: 1180px;
  margin: 0 auto;
}

.notebook-grid {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

/* Wide notebook page (no spirals) */
.spiral-notebook {
  position: relative;
  background: var(--color-parchment);
  border: 2px solid var(--color-coffee);
  border-radius: 6px;
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

/* Ruled lines every 32px + red margin line. Every text element below uses
   a 32px line-height so the writing sits on the lines. */
.notebook-page {
  --line: 32px;
  --margin-x: 1.75rem;
  width: 100%;
  padding: var(--line) 2.5rem var(--line) 2.5rem;
  background-image:
    linear-gradient(90deg, transparent var(--margin-x), rgb(var(--c-brick-rgb) / 0.35) var(--margin-x), rgb(var(--c-brick-rgb) / 0.35) calc(var(--margin-x) + 2px), transparent calc(var(--margin-x) + 2px)),
    repeating-linear-gradient(
      transparent,
      transparent calc(var(--line) - 1px),
      rgb(var(--c-navy-rgb) / 0.22) calc(var(--line) - 1px),
      rgb(var(--c-navy-rgb) / 0.22) var(--line)
    );
}

.notebook-top-row {
  display: flex;
  gap: 2.5rem;
  align-items: flex-start;
}

.notebook-photo-card {
  position: relative;
  background: var(--c-cream);
  padding: 0.5rem 0.5rem 1rem;
  border: 1px solid rgb(var(--c-ink-rgb) / 0.25);
  box-shadow: var(--shadow-card);
  transform: rotate(-3deg);
  width: 210px;
  margin-left: 1rem;
  margin-top: 0.5rem;
  flex-shrink: 0;
}

.scotch-tape {
  position: absolute;
  top: -22px;
  left: 50%;
  transform: translateX(-50%) rotate(-4deg);
  width: 64px;
  height: auto;
  pointer-events: none;
}

.notebook-photo {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
}

/* Text column: transparent background so the lines stay visible.
   The small top padding drops each baseline onto a ruled line. */
.notebook-text {
  flex: 1;
  min-width: 0;
  padding-top: 7px;
  line-height: var(--line);
}

.notebook-intro {
  font-size: 1.02rem;
  line-height: var(--line);
  white-space: pre-line;
  margin: 0 0 var(--line);
}

.watch-title {
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 600;
  line-height: var(--line);
  color: var(--color-navy);
  margin: 0;
}

.watch-list {
  list-style: disc inside;
  font-size: 0.95rem;
  line-height: var(--line);
  margin: 0 0 var(--line);
}

.watch-item-title {
  font-weight: 600;
}

/* Sources start on their own line, still on the ruled lines */
.watch-links {
  display: block;
  padding-left: 1.4em;
}

.lang-line {
  font-size: 0.95rem;
  line-height: var(--line);
  margin: 0;
}

/* Below the notebook: 3 postcards side by side */
.about-side {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;
  align-items: start;
}

.mini-postcard {
  position: relative;
  width: 100%;
  background-color: var(--color-old-paper);
  background-image: url('/svg/carte-postale-vierge.svg');
  background-size: 100% 100%;
  border: 2px solid var(--color-coffee);
  border-radius: 4px;
  padding: 1.35rem;
  box-shadow: var(--shadow-card);
}

.cv-postcard {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  transform: rotate(-1.5deg);
}

.mini-stamp {
  width: 58px;
  height: auto;
  flex-shrink: 0;
}

.soft-postcard {
  transform: rotate(1.2deg);
}

.hobbies-postcard {
  transform: rotate(-1deg);
}

.mini-title {
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-navy);
  margin-bottom: 0.75rem;
}

.soft-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
}

.soft-tag {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  background: rgb(var(--c-cream-rgb) / 0.92);
  border: 1px solid var(--color-coffee);
  padding: 0.2rem 0.6rem;
  border-radius: 3px;
}

.hobbies-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.65rem;
}

.hobby-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  background: rgb(var(--c-cream-rgb) / 0.9);
  border: 1px solid rgb(var(--c-bronze-rgb) / 0.3);
  border-radius: 4px;
  padding: 0.55rem 0.75rem;
}

.hobby-emoji {
  font-size: 1.4rem;
  flex-shrink: 0;
}

.hobby-name {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-navy);
}

.hobby-detail {
  font-size: 0.8rem;
  color: var(--color-ink);
}

@media (max-width: 880px) {
  .about-side {
    grid-template-columns: 1fr;
  }

  /* Red margin line moved closer to the edge, text starts after it */
  .notebook-page {
    --margin-x: 0.9rem;
    padding-inline: 1.9rem 1rem;
  }

  .notebook-intro,
  .watch-list,
  .lang-line {
    font-size: 0.88rem;
  }

  .notebook-top-row {
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }

  .notebook-photo-card {
    margin-left: 0;
  }
}
</style>
