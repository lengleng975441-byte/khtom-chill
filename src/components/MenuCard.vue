<script setup>
import { computed } from 'vue'
import { BCard, BCardBody, BCardTitle } from 'bootstrap-vue-next'
import ItemImage from './ItemImage.vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({ item: { type: Object, required: true } })
const emit = defineEmits(['open'])
const price = computed(() => props.item.price.toFixed(2))
</script>

<template>
  <BCard
    no-body
    tag="article"
    class="menu-card h-100"
    role="button"
    tabindex="0"
    :aria-label="`${item.code} ${item.name} $${price}`"
    @click="emit('open')"
    @keydown.enter.space.prevent="emit('open')"
  >
    <div class="media ratio ratio-4x3">
      <ItemImage :src="item.image" :alt="item.name" />
      <span v-if="item.credit" class="sample-chip font-khmer">រូបគំរូ</span>
    </div>
    <span class="code-chip">{{ item.code }}</span>
    <span v-if="item.isNew" class="new-chip font-khmer">✦ ថ្មី</span>

    <BCardBody class="d-flex flex-column gap-2 p-3">
      <BCardTitle tag="h3" class="item-name font-khmer mb-0">{{ item.name }}</BCardTitle>
      <div class="d-flex align-items-center justify-content-between mt-auto">
        <span class="price"><small>$</small>{{ price }}</span>
        <span class="go" aria-hidden="true"><AppIcon name="arrow-right" :size="14" /></span>
      </div>
    </BCardBody>
  </BCard>
</template>

<style scoped>
.menu-card {
  --bs-card-bg: var(--surface);
  --bs-card-border-width: 0;
  --bs-card-border-radius: 1.25rem;
  --bs-card-inner-border-radius: 1.25rem;
  overflow: hidden;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.menu-card:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}
@media (hover: hover) {
  .menu-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
  .menu-card:hover :deep(.photo) { transform: scale(1.06); }
  .menu-card:hover .go { background: var(--accent); color: #fff; }
}

.code-chip,
.new-chip {
  position: absolute;
  top: 10px;
  z-index: 2;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.4;
}
.code-chip {
  left: 10px;
  color: var(--ink);
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}
/* "sample photo" tag, bottom-right of the photo (override .ratio > * full-size rule) */
.media > .sample-chip {
  z-index: 2;
  top: auto;
  left: auto;
  right: 8px;
  bottom: 8px;
  width: auto;
  height: auto;
  padding: 0.05rem 0.5rem;
  border-radius: 999px;
  font-size: 0.65rem;
  line-height: 1.6;
  color: #fff;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
.new-chip {
  right: 10px;
  color: #fff;
  background: linear-gradient(135deg, #34c26b, #1f9d55);
  box-shadow: 0 4px 12px rgba(31, 157, 85, 0.4);
}

.item-name {
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.65;
  /* clamp long Khmer names to 2 lines */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.price {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--accent);
  letter-spacing: -0.01em;
}
.price small {
  font-size: 0.65em;
  font-weight: 700;
  margin-right: 1px;
  vertical-align: 0.35em;
}
.go {
  display: inline-grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
  transition: background-color 0.2s, color 0.2s;
}
@media (min-width: 576px) {
  .item-name { font-size: 1rem; }
  .price { font-size: 1.4rem; }
}
</style>
