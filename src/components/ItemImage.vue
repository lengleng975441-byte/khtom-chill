<script setup>
// Dish photo with loading shimmer, fade-in, and branded fallback when missing/broken
import { ref, computed, watch } from 'vue'
import { BImg } from 'bootstrap-vue-next'
import { logo } from '../data/menu.js'

const props = defineProps({
  src: String,
  alt: String,
  lazy: { type: Boolean, default: true },
})
const loaded = ref(false)
const broken = ref(false)
const showImage = computed(() => props.src && !broken.value)

watch(() => props.src, () => {
  loaded.value = false
  broken.value = false
})
</script>

<template>
  <div class="item-image" :class="{ ready: loaded || !showImage }">
    <BImg
      v-if="showImage"
      :src="src"
      :alt="alt"
      :lazy="lazy"
      class="photo"
      :class="{ show: loaded }"
      @load="loaded = true"
      @error="broken = true"
    />
    <div v-else class="fallback d-flex align-items-center justify-content-center">
      <img :src="logo" alt="" class="fallback-logo" />
    </div>
  </div>
</template>

<style scoped>
.item-image {
  overflow: hidden;
  background: linear-gradient(90deg, #ece7df 25%, #f6f2ec 50%, #ece7df 75%);
  background-size: 200% 100%;
  animation: shimmer 1.3s linear infinite;
}
.item-image.ready {
  animation: none;
  background: #f1ede7;
}
@keyframes shimmer {
  to { background-position: -200% 0; }
}
.photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.4s ease, transform 0.5s ease;
}
.photo.show { opacity: 1; }
.fallback {
  width: 100%;
  height: 100%;
  background:
    radial-gradient(circle at 30% 20%, rgba(224, 138, 44, 0.25), transparent 55%),
    linear-gradient(145deg, var(--brand-2), var(--brand));
}
.fallback-logo {
  width: 42%;
  max-width: 140px;
  opacity: 0.55;
}
</style>
