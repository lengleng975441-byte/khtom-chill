<script setup>
import { BRow, BCol } from 'bootstrap-vue-next'
import MenuCard from './MenuCard.vue'

defineProps({ category: { type: Object, required: true } })
defineEmits(['open'])
</script>

<template>
  <section :id="category.id" class="menu-section pt-4">
    <div class="section-head d-flex align-items-center gap-3 mb-3">
      <span class="letter">{{ category.letter }}</span>
      <h2 class="title font-khmer m-0">{{ category.title }}</h2>
      <span class="rule flex-grow-1"></span>
      <span class="count font-khmer">{{ category.items.length }} មុខ</span>
    </div>
    <!-- 2 cols on phones, 3 on tablets, 4 on desktop -->
    <BRow cols="2" cols-md="3" cols-lg="4" class="g-3 g-md-4">
      <BCol v-for="item in category.items" :key="item.code">
        <MenuCard :item="item" @open="$emit('open', item, category)" />
      </BCol>
    </BRow>
  </section>
</template>

<style scoped>
.menu-section {
  scroll-margin-top: calc(var(--nav-h) + 4px);
}
.letter {
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: var(--brand);
  color: var(--accent);
  font-weight: 800;
  font-size: 0.95rem;
}
.title {
  font-size: clamp(1.1rem, 3vw, 1.35rem);
  font-weight: 700;
  line-height: 1.5;
}
.rule {
  height: 1px;
  background: var(--line);
}
.count {
  font-size: 0.8rem;
  color: var(--muted);
  white-space: nowrap;
}
</style>
