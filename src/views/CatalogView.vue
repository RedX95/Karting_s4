<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { fetchKartTypes, fetchKarts } from '../api'

const route = useRoute()
const router = useRouter()

const kartTypes = ref([])
const karts = ref([])
const loading = ref(true)

const search = ref('')
const typeId = ref(route.query.cat ?? '')

let searchTimer = null

async function loadKarts() {
  loading.value = true
  try {
    const params = {}
    if (typeId.value) params.cat = typeId.value
    if (search.value.trim()) params.q = search.value.trim()
    karts.value = await fetchKarts(params)
  } catch (e) {
    console.error('Failed to load karts:', e)
  } finally {
    loading.value = false
  }
}

function onSearchInput() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(loadKarts, 300)
}

watch(
  () => route.query.cat,
  (c) => {
    typeId.value = c ?? ''
    loadKarts()
  },
)

function setType(id) {
  typeId.value = id
  router.push({ name: 'catalog', query: id ? { cat: id } : {} })
}

onMounted(async () => {
  try {
    kartTypes.value = await fetchKartTypes()
  } catch (e) {
    console.error('Failed to load kart types:', e)
  }
  loadKarts()
})
</script>

<template>
  <div class="container page">
    <h1 class="page__title">Каталог картов</h1>
    <p class="page__lead">
      Выберите тип карты или найдите модель по названию.
    </p>

    <div class="toolbar">
      <label class="search">
        <span class="visually-hidden">Поиск</span>
        <input v-model="search" type="search" placeholder="Поиск по названию…" class="search__input" @input="onSearchInput" />
      </label>
    </div>

    <div class="filters" role="tablist" aria-label="Категории">
      <button
        type="button"
        class="filters__btn"
        :class="{ 'filters__btn--active': !typeId }"
        role="tab"
        :aria-selected="!typeId"
        @click="setType('')"
      >
        Все
      </button>
      <button
        v-for="c in kartTypes"
        :key="c.id"
        type="button"
        class="filters__btn"
        :class="{ 'filters__btn--active': typeId === c.id }"
        role="tab"
        :aria-selected="typeId === c.id"
        @click="setType(c.id)"
      >
        <span aria-hidden="true">{{ c.icon }}</span>
        {{ c.name }}
      </button>
    </div>

    <p v-if="loading" class="loading">Загрузка…</p>
    <p v-else-if="karts.length === 0" class="empty">Ничего не найдено. Попробуйте другой запрос.</p>

    <div v-else class="grid-products">
      <ProductCard v-for="p in karts" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 2rem 0 3rem;
}

.page__title {
  margin: 0 0 0.5rem;
  font-size: 1.75rem;
}

.page__lead {
  margin: 0 0 1.5rem;
  color: var(--color-text-muted);
  max-width: 40rem;
}

.toolbar {
  margin-bottom: 1rem;
}

.search__input {
  width: 100%;
  max-width: 320px;
  padding: 0.65rem 1rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  font: inherit;
  background: var(--color-surface);
}

.search__input:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.filters__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.5rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  font: inherit;
  cursor: pointer;
  color: var(--color-text-muted);
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}

.filters__btn:hover {
  border-color: var(--color-primary);
  color: var(--color-text);
}

.filters__btn--active {
  background: var(--color-primary-soft);
  border-color: var(--color-primary);
  color: var(--color-primary-dark);
  font-weight: 600;
}

.grid-products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.25rem;
}

.empty {
  padding: 2rem;
  text-align: center;
  color: var(--color-text-muted);
  background: var(--color-bg-soft);
  border-radius: 14px;
}

.loading {
  padding: 2rem;
  text-align: center;
  color: var(--color-text-muted);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
