<script setup>
import { BContainer, BImg, BFormInput } from 'bootstrap-vue-next'
import AppIcon from './AppIcon.vue'

defineProps({
  logo: String,
  itemCount: Number,
  categoryCount: Number,
})
const query = defineModel('query', { type: String, default: '' })
</script>

<template>
  <header class="hero text-white">
    <BContainer class="position-relative py-4 py-md-5">
      <div class="d-flex align-items-center gap-3 gap-md-4">
        <div class="logo-wrap flex-shrink-0">
          <BImg :src="logo" alt="ខ្ទម Chill logo" class="logo" />
        </div>
        <div class="min-w-0">
          <span class="eyebrow">Digital Menu</span>
          <h1 class="brand font-khmer m-0">ខ្ទម Chill</h1>
          <p class="meta font-khmer mb-0">{{ itemCount }} មុខម្ហូប · {{ categoryCount }} ប្រភេទ</p>
        </div>
      </div>

      <div class="search mt-4">
        <AppIcon name="search" :size="18" class="search-icon" />
        <BFormInput
          v-model="query"
          type="search"
          placeholder="ស្វែងរកម្ហូប ឬ លេខកូដ (ឧ. B01)…"
          aria-label="Search menu"
          autocomplete="off"
          class="search-input font-khmer"
        />
      </div>
    </BContainer>
  </header>
</template>

<style scoped>
.hero {
  background:
    radial-gradient(circle at 88% -20%, rgba(224, 138, 44, 0.5), transparent 45%),
    radial-gradient(circle at -10% 120%, rgba(224, 138, 44, 0.18), transparent 40%),
    linear-gradient(160deg, #3d2a06 0%, var(--brand) 70%);
  border-radius: 0 0 28px 28px;
}
.logo-wrap {
  width: clamp(68px, 14vw, 96px);
  height: clamp(68px, 14vw, 96px);
  border-radius: 50%;
  padding: 8px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}
.logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.eyebrow {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.brand {
  font-size: clamp(1.75rem, 5vw, 2.5rem);
  font-weight: 700;
  line-height: 1.35;
}
.meta {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.65);
}
.search {
  position: relative;
  max-width: 560px;
}
.search-icon {
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted);
  pointer-events: none;
  z-index: 1;
}
.search-input {
  height: 52px;
  padding-left: 48px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  font-size: 0.95rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}
.search-input:focus {
  box-shadow: 0 0 0 4px rgba(224, 138, 44, 0.45), 0 10px 30px rgba(0, 0, 0, 0.25);
}
</style>
