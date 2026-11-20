<script setup>
import { ref } from 'vue'
import { BModal } from 'bootstrap-vue-next'
import { photoCredits } from '../data/credits.js'

const open = ref(false)
</script>

<template>
  <template v-if="photoCredits.length">
    <button type="button" class="credits-link" @click="open = true">Photo credits</button>

    <BModal v-model="open" title="Photo credits" centered scrollable no-footer size="lg">
      <p class="small text-muted-warm font-khmer">
        រូបភាពមួយចំនួនជារូបគំរូ (មិនមែនរូបម្ហូបពិតរបស់ហាង) — Some photos are sample images used under open licenses.
      </p>
      <ul class="list-unstyled small mb-0">
        <li v-for="c in photoCredits" :key="c.code" class="py-2 border-bottom">
          <strong>{{ c.code }}</strong> —
          <a :href="c.source" target="_blank" rel="noopener">{{ c.title || 'Photo' }}</a>
          by {{ c.creator || 'unknown' }},
          <a :href="c.licenseUrl" target="_blank" rel="noopener">{{ c.license }}</a>
          <span class="text-muted-warm">(resized)</span>
        </li>
      </ul>
    </BModal>
  </template>
</template>

<style scoped>
.credits-link {
  border: 0;
  background: none;
  padding: 0;
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.75rem;
  text-decoration: underline;
}
.credits-link:hover { color: #fff; }
</style>
