<script setup>
import { ref, watch, nextTick } from 'vue'
import { BContainer, BButton } from 'bootstrap-vue-next'

const props = defineProps({
  categories: { type: Array, required: true },
  activeId: String,
})
const emit = defineEmits(['select'])
const track = ref(null)

// Keep the active chip visible in the horizontal strip
watch(
  () => props.activeId,
  async (id) => {
    await nextTick()
    const t = track.value
    const btn = t?.querySelector(`[data-id="${id}"]`)
    if (t && btn) {
      t.scrollTo({ left: btn.offsetLeft - (t.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' })
    }
  },
)

function go(id) {
  emit('select', id)
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <nav class="category-nav sticky-top" aria-label="Menu categories">
    <BContainer class="h-100 px-0">
      <div ref="track" class="track position-relative h-100 d-flex align-items-center gap-2 px-3">
        <BButton
          v-for="cat in categories"
          :key="cat.id"
          :data-id="cat.id"
          pill
          class="chip font-khmer flex-shrink-0"
          :class="{ active: cat.id === activeId }"
          :aria-current="cat.id === activeId ? 'true' : undefined"
          @click="go(cat.id)"
        >
          {{ cat.title }}
          <span class="chip-count">{{ cat.items.length }}</span>
        </BButton>
      </div>
    </BContainer>
  </nav>
</template>

<style scoped>
.category-nav {
  height: var(--nav-h);
  background: rgba(247, 244, 239, 0.82);
  backdrop-filter: saturate(160%) blur(14px);
  -webkit-backdrop-filter: saturate(160%) blur(14px);
  border-bottom: 1px solid var(--line);
}
.track {
  overflow-x: auto;
  scrollbar-width: none;
  /* soft fade at the scroll edges */
  mask-image: linear-gradient(90deg, transparent 0, #000 16px, #000 calc(100% - 16px), transparent 100%);
}
.track::-webkit-scrollbar { display: none; }

.chip {
  --bs-btn-padding-y: 0.45rem;
  --bs-btn-padding-x: 1rem;
  --bs-btn-font-size: 0.875rem;
  --bs-btn-color: var(--ink);
  --bs-btn-bg: var(--surface);
  --bs-btn-border-color: var(--line);
  --bs-btn-hover-color: var(--ink);
  --bs-btn-hover-bg: var(--accent-soft);
  --bs-btn-hover-border-color: rgba(224, 138, 44, 0.35);
  --bs-btn-active-color: #fff;
  --bs-btn-active-bg: var(--accent);
  --bs-btn-active-border-color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  white-space: nowrap;
  box-shadow: 0 1px 2px rgba(31, 26, 20, 0.04);
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
}
.chip.active {
  color: #fff;
  background: var(--accent);
  border-color: var(--accent);
  box-shadow: 0 6px 16px rgba(224, 138, 44, 0.35);
}
.chip-count {
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.25rem 0.45rem;
  border-radius: 999px;
  background: var(--bg);
  color: var(--muted);
}
.chip.active .chip-count {
  background: rgba(255, 255, 255, 0.25);
  color: #fff;
}
</style>
