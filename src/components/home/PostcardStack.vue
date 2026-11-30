<template>
  <!-- Dense overlapping postcards background that extends naturally without clipping -->
  <div class="postcard-stack-layer" aria-hidden="true">
    <img
      v-for="(card, idx) in scatteredCards"
      :key="idx"
      :src="$asset(card.src)"
      alt=""
      loading="lazy"
      class="stack-card"
      :style="{
        top: card.top,
        left: card.left,
        width: card.width,
        transform: `rotate(${card.rotate})`
      }"
    />
  </div>
</template>

<script setup>
const scatteredCards = [
  { src: '/img/postcard2.webp',  top: '-4%',  left: '-5%',  width: '290px', rotate: '-18deg' },
  { src: '/img/postcard3.webp',  top: '0%',   left: '11%',  width: '275px', rotate: '14deg' },
  { src: '/img/postcard4.webp',  top: '-5%',  left: '28%',  width: '265px', rotate: '-9deg' },
  { src: '/img/postcard5.webp',  top: '3%',   left: '44%',  width: '275px', rotate: '19deg' },
  { src: '/img/postcard6.webp',  top: '-3%',  left: '62%',  width: '270px', rotate: '-14deg' },
  { src: '/img/postcard7.webp',  top: '2%',   left: '80%',  width: '280px', rotate: '11deg' },

  { src: '/img/postcard8.webp',  top: '18%',  left: '-6%',  width: '285px', rotate: '22deg' },
  { src: '/img/postcard9.webp',  top: '22%',  left: '10%',  width: '265px', rotate: '-12deg' },
  { src: '/img/postcard10.webp', top: '20%',  left: '28%',  width: '260px', rotate: '7deg' },
  { src: '/img/postcard11.webp', top: '24%',  left: '52%',  width: '265px', rotate: '-16deg' },
  { src: '/img/postcard12.webp', top: '18%',  left: '70%',  width: '275px', rotate: '13deg' },
  { src: '/img/postcard.webp',   top: '21%',  left: '86%',  width: '220px', rotate: '-21deg' },

  { src: '/img/postcard3.webp',  top: '44%',  left: '-4%',  width: '275px', rotate: '-11deg' },
  { src: '/img/postcard5.webp',  top: '46%',  left: '16%',  width: '260px', rotate: '17deg' },
  { src: '/img/postcard7.webp',  top: '48%',  left: '64%',  width: '270px', rotate: '-8deg' },
  { src: '/img/postcard2.webp',  top: '44%',  left: '82%',  width: '280px', rotate: '20deg' },

  { src: '/img/postcard4.webp',  top: '68%',  left: '-3%',  width: '275px', rotate: '14deg' },
  { src: '/img/postcard6.webp',  top: '72%',  left: '15%',  width: '265px', rotate: '-16deg' },
  { src: '/img/postcard8.webp',  top: '70%',  left: '34%',  width: '270px', rotate: '9deg' },
  { src: '/img/postcard9.webp',  top: '74%',  left: '54%',  width: '265px', rotate: '-13deg' },
  { src: '/img/postcard10.webp', top: '69%',  left: '74%',  width: '275px', rotate: '18deg' },
  { src: '/img/postcard11.webp', top: '76%',  left: '88%',  width: '265px', rotate: '-22deg' }
]
</script>

<style scoped>
/* Allow cards to extend beyond the bottom edge instead of slicing them */
.postcard-stack-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
  z-index: 1;
}

.stack-card {
  position: absolute;
  height: auto;
  filter: drop-shadow(3px 5px 12px rgb(var(--c-ink-rgb) / 0.24));
  opacity: 0.94;
}

@media (max-width: 768px) {
  .stack-card {
    transform: scale(0.62);
    opacity: 0.72;
  }
}
</style>
