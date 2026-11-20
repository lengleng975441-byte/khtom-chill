<script setup>
import { BContainer, BImg, BButton } from 'bootstrap-vue-next'
import AppIcon from './AppIcon.vue'
import PhotoCredits from './PhotoCredits.vue'

defineProps({
  logo: String,
  tiktok: { type: Object, required: true },
})
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer text-white mt-5">
    <BContainer class="py-5 d-flex flex-column align-items-center text-center gap-3">
      <BImg :src="logo" alt="ខ្ទម Chill" width="72" height="72" rounded="circle" class="footer-logo object-fit-cover" />
      <div class="font-khmer fs-5 fw-bold">ខ្ទម Chill</div>
      <BButton :href="tiktok.url" target="_blank" rel="noopener" pill variant="light" class="tiktok-btn">
        <AppIcon name="tiktok" :size="16" />
        {{ tiktok.handle }}
      </BButton>
      <small class="opacity-50">© {{ year }} ខ្ទម Chill · Digital Menu</small>
      <PhotoCredits />
    </BContainer>
  </footer>
</template>

<style scoped>
.site-footer {
  background:
    radial-gradient(circle at 50% -40%, rgba(224, 138, 44, 0.3), transparent 55%),
    var(--brand);
  border-radius: 28px 28px 0 0;
}
.footer-logo {
  border: 2px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}
.tiktok-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  padding: 0.5rem 1.1rem;
}
</style>
