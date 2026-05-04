<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { fetchKart } from '../api'
import { useCartStore } from '../store/cart'

const route = useRoute()
const cart = useCartStore()

const kart = ref(null)
const loading = ref(true)

async function loadKart() {
  loading.value = true
  try {
    kart.value = await fetchKart(route.params.id)
  } catch (e) {
    kart.value = null
  } finally {
    loading.value = false
  }
}

onMounted(loadKart)
watch(() => route.params.id, loadKart)

function addToCart() {
  if (kart.value) cart.add(kart.value, 1)
}
</script>

<template>
  <div v-if="loading" class="container page">
    <p>Загрузка…</p>
  </div>

  <div v-else-if="!kart" class="container page">
    <p>Карт не найден.</p>
    <RouterLink to="/catalog">← В каталог</RouterLink>
  </div>

  <div v-else class="container page">
    <RouterLink to="/catalog" class="back">← Назад в каталог</RouterLink>

    <div class="layout">
      <div class="visual">
        <img :src="kart.imageUrl" :alt="kart.title" class="visual__image" />
      </div>
      <div class="info">
        <p class="info__cat">{{ kart.kartTypeName }}</p>
        <h1 class="info__title">{{ kart.title }}</h1>
        <p class="info__meta">
          Возраст: от {{ kart.minAge }} лет · {{ kart.maxSpeed }}
        </p>
        <p class="info__price">{{ kart.price }} ₽</p>
        <p class="info__desc">{{ kart.description }}</p>
        <div class="info__actions">
          <button type="button" class="btn btn--primary" @click="addToCart">
            В корзину
          </button>
          <RouterLink to="/cart" class="btn btn--ghost">Открыть корзину</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 2rem 0 3rem;
}

.back {
  display: inline-block;
  margin-bottom: 1.25rem;
  color: var(--color-primary-dark);
  text-decoration: none;
  font-weight: 500;
}

.back:hover {
  text-decoration: underline;
}

.layout {
  display: grid;
  gap: 2rem;
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
}

.visual {
  border-radius: 20px;
  aspect-ratio: 1;
  overflow: hidden;
  border: 1px solid var(--color-border);
}

.visual__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info__cat {
  margin: 0 0 0.5rem;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
}

.info__title {
  margin: 0 0 0.75rem;
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  line-height: 1.25;
}

.info__meta {
  margin: 0 0 1rem;
  color: var(--color-text-muted);
}

.info__price {
  margin: 0 0 1rem;
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-primary-dark);
}

.info__desc {
  margin: 0 0 1.5rem;
  line-height: 1.65;
  color: var(--color-text);
}

.info__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
