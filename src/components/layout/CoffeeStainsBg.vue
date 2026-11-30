<template>
  <!-- Rich global background layer of repeated coffee stains across the whole page -->
  <div class="coffee-stains-bg" aria-hidden="true">
    <img
      v-for="(stain, idx) in stains"
      :key="idx"
      :src="$asset(stain.src)"
      alt=""
      loading="lazy"
      class="bg-stain"
      :style="{
        top: stain.top,
        left: stain.left,
        width: stain.width,
        opacity: stain.opacity,
        transform: `rotate(${stain.rotate})`
      }"
    />
  </div>
</template>

<script setup>
const stains = [
  { src: '/img/tacheCafe.webp',  top: '3%',  left: '6%',  width: '210px', opacity: 0.45, rotate: '-12deg' },
  { src: '/img/tacheCafe1.webp', top: '8%',  left: '78%', width: '180px', opacity: 0.4,  rotate: '24deg' },
  { src: '/img/tacheCafe2.webp', top: '14%', left: '42%', width: '230px', opacity: 0.35, rotate: '8deg' },
  { src: '/img/tacheCafe3.webp', top: '20%', left: '12%', width: '190px', opacity: 0.45, rotate: '-20deg' },
  { src: '/img/tacheCafe4.webp', top: '24%', left: '82%', width: '210px', opacity: 0.45, rotate: '15deg' },
  { src: '/img/tacheCafe5.webp', top: '30%', left: '55%', width: '170px', opacity: 0.35, rotate: '-8deg' },
  { src: '/img/tacheCafe.webp',  top: '36%', left: '4%',  width: '220px', opacity: 0.4,  rotate: '32deg' },
  { src: '/img/tacheCafe1.webp', top: '42%', left: '72%', width: '195px', opacity: 0.42, rotate: '-15deg' },
  { src: '/img/tacheCafe2.webp', top: '48%', left: '26%', width: '210px', opacity: 0.35, rotate: '19deg' },
  { src: '/img/tacheCafe3.webp', top: '54%', left: '85%', width: '185px', opacity: 0.45, rotate: '-25deg' },
  { src: '/img/tacheCafe4.webp', top: '60%', left: '8%',  width: '220px', opacity: 0.42, rotate: '11deg' },
  { src: '/img/tacheCafe5.webp', top: '66%', left: '50%', width: '190px', opacity: 0.36, rotate: '-18deg' },
  { src: '/img/tacheCafe.webp',  top: '72%', left: '78%', width: '215px', opacity: 0.44, rotate: '22deg' },
  { src: '/img/tacheCafe1.webp', top: '78%', left: '18%', width: '185px', opacity: 0.4,  rotate: '-10deg' },
  { src: '/img/tacheCafe2.webp', top: '84%', left: '62%', width: '225px', opacity: 0.38, rotate: '14deg' },
  { src: '/img/tacheCafe3.webp', top: '90%', left: '5%',  width: '200px', opacity: 0.45, rotate: '-22deg' },
  { src: '/img/tacheCafe4.webp', top: '94%', left: '80%', width: '195px', opacity: 0.42, rotate: '28deg' }
]
</script>

<style scoped>
.coffee-stains-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.bg-stain {
  position: absolute;
  height: auto;
}
</style>
