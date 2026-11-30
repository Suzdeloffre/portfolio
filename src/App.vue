<template>
  <div class="app-root">
    <!-- Global repeated coffee stains background -->
    <CoffeeStainsBg />

    <NavLace />

    <main class="app-main">
      <Hero />
      <Notebook />
      <Experiences />
      <SkillTickets />
      <ProjectCarousel />
      <PullmanForm />
    </main>

    <Footer />
    <BackToTop />
  </div>
</template>

<script setup>
import CoffeeStainsBg from '@/components/layout/CoffeeStainsBg.vue'
import NavLace from '@/components/layout/NavLace.vue'
import Footer from '@/components/layout/Footer.vue'
import BackToTop from '@/components/layout/BackToTop.vue'
import Hero from '@/components/home/Hero.vue'
import Notebook from '@/components/about/Notebook.vue'
import Experiences from '@/components/about/Experiences.vue'
import SkillTickets from '@/components/about/SkillTickets.vue'
import ProjectCarousel from '@/components/projects/ProjectCarousel.vue'
import PullmanForm from '@/components/contact/PullmanForm.vue'
</script>

<style scoped>
.app-root {
  position: relative;
  min-height: 100vh;
  background-color: var(--color-parchment);
  overflow-x: hidden;
}

.app-main {
  position: relative;
  z-index: 1;
}
</style>
