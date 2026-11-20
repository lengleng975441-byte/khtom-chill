<script setup>
import { computed } from 'vue'
import { BModal } from 'bootstrap-vue-next'
import ItemImage from './ItemImage.vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  item: Object,
  category: Object,
})
const show = defineModel({ type: Boolean, default: false })
const price = computed(() => props.item?.price.toFixed(2))
</script>

<template>
  <BModal
    v-model="show"
    centered
    no-header
    no-footer
    content-class="item-modal"
    body-class="p-0"
  >
    <template v-if="item">
      <div class="position-relative">
        <div class="ratio ratio-4x3">
          <ItemImage :src="item.image" :alt="item.name" :lazy="false" />
        </div>
        <button type="button" class="item-modal-close" aria-label="Close" @click="show = false">
          <AppIcon name="x" :size="18" />
        </button>
      </div>

      <div class="p-4">
        <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
          <span class="item-modal-code">{{ item.code }}</span>
          <span v-if="item.isNew" class="item-modal-new font-khmer">✦ ថ្មី</span>
          <span v-if="category" class="font-khmer text-muted-warm small">{{ category.title }}</span>
        </div>
        <h3 class="font-khmer fw-bold fs-4 lh-base mb-3">{{ item.name }}</h3>
        <div class="item-modal-price"><small>$</small>{{ price }}</div>
        <p v-if="item.credit" class="item-modal-credit mt-3 mb-0">
          <span class="font-khmer">រូបគំរូ</span> · Photo:
          <a :href="item.credit.source" target="_blank" rel="noopener">{{ item.credit.creator || 'source' }}</a>,
          <a :href="item.credit.licenseUrl" target="_blank" rel="noopener">{{ item.credit.license }}</a>
        </p>
      </div>
    </template>
  </BModal>
</template>

<!-- Not scoped: BModal teleports its content to <body> -->
<style>
.item-modal {
  --bs-modal-bg: #fff;
  background: #fff;
  border: 0;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
}
.item-modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 3;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 50%;
  color: var(--ink);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
}
.item-modal-code,
.item-modal-new {
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
}
.item-modal-code { background: var(--bg); color: var(--ink); }
.item-modal-new { background: linear-gradient(135deg, #34c26b, #1f9d55); color: #fff; }
.item-modal-price {
  font-size: 2rem;
  font-weight: 800;
  color: var(--accent);
  line-height: 1;
}
.item-modal-credit {
  font-size: 0.75rem;
  color: var(--muted);
}
.item-modal-credit a { color: inherit; }
.item-modal-price small {
  font-size: 0.6em;
  vertical-align: 0.45em;
  margin-right: 2px;
}
</style>
