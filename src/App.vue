<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { BContainer, BButton } from 'bootstrap-vue-next'
import AppHeader from './components/AppHeader.vue'
import CategoryNav from './components/CategoryNav.vue'
import MenuSection from './components/MenuSection.vue'
import ItemModal from './components/ItemModal.vue'
import AppFooter from './components/AppFooter.vue'
import AppIcon from './components/AppIcon.vue'
import { categories, logo, footerLogo, tiktok } from './data/menu.js'

const itemCount = categories.reduce((n, c) => n + c.items.length, 0)

// --- Search ---------------------------------------------------------------
const query = ref('')
const visibleCategories = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return categories
  return categories
    .map((c) => ({
      ...c,
      items: c.items.filter((i) => i.name.toLowerCase().includes(q) || i.code.toLowerCase().includes(q)),
    }))
    .filter((c) => c.items.length)
})

// --- Scroll-spy: highlight the category currently in view -----------------
const activeId = ref(categories[0].id)
let observer
let lockUntil = 0

function onSelect(id) {
  activeId.value = id
  lockUntil = Date.now() + 1000 // ignore scroll-spy while smooth-scrolling
}

function observeSections() {
  observer?.disconnect()
  visibleCategories.value.forEach((c) => {
    const el = document.getElementById(c.id)
    if (el) observer.observe(el)
  })
}

watch(visibleCategories, async (cats) => {
  if (cats.length && !cats.some((c) => c.id === activeId.value)) activeId.value = cats[0].id
  await nextTick()
  observeSections()
})

// --- Item detail modal -----------------------------------------------------
const modalOpen = ref(false)
const selected = ref({ item: null, category: null })
function openItem(item, category) {
  selected.value = { item, category }
  modalOpen.value = true
}

// --- Back-to-top button ----------------------------------------------------
const showTop = ref(false)
const onScroll = () => (showTop.value = window.scrollY > 700)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting)
      if (visible.length && Date.now() > lockUntil) activeId.value = visible[0].target.id
    },
    { rootMargin: '-80px 0px -60% 0px' },
  )
  observeSections()
  window.addEventListener('scroll', onScroll, { passive: true })})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <AppHeader v-model:query="query" :logo="logo" :item-count="itemCount" :category-count="categories.length" />
  <CategoryNav v-if="visibleCategories.length" :categories="visibleCategories" :active-id="activeId" @select="onSelect" />

  <BContainer tag="main" class="pb-4">
    <MenuSection v-for="cat in visibleCategories" :key="cat.id" :category="cat" @open="openItem" />

    <div v-if="!visibleCategories.length" class="empty text-center py-5">
      <div class="empty-icon mx-auto mb-3"><AppIcon name="search" :size="28" /></div>
      <h2 class="font-khmer fs-5 fw-bold mb-1">រកមិនឃើញម្ហូបទេ</h2>
      <p class="font-khmer text-muted-warm mb-3">សាកល្បងពាក្យផ្សេង ឬ លេខកូដម្ហូប</p>
      <BButton variant="accent" pill class="font-khmer px-4" @click="query = ''">មើលម្ហូបទាំងអស់</BButton>
    </div>
  </BContainer>

  <AppFooter :logo="footerLogo" :tiktok="tiktok" />

  <ItemModal v-model="modalOpen" :item="selected.item" :category="selected.category" />

  <Transition name="fade">
    <BButton v-if="showTop" variant="accent" class="to-top rounded-circle" aria-label="Back to top" @click="toTop">
      <AppIcon name="arrow-up" :size="18" />
    </BButton>
  </Transition>
</template>

<style scoped>
.empty-icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--accent-soft);
  color: var(--accent);
}
.to-top {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 1030;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  padding: 0;
  box-shadow: 0 10px 24px rgba(224, 138, 44, 0.45);
}
</style>
