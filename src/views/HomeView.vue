<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { fetchKartTypes, fetchKarts } from '../api'

const kartTypes = ref([])
const featured = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [types, karts] = await Promise.all([fetchKartTypes(), fetchKarts()])
    kartTypes.value = types
    featured.value = karts.slice(0, 4)
  } catch (e) {
    console.error('Failed to load data:', e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <section class="hero">
      <div class="container hero__grid">
        <div class="hero__text">
          <h1 class="hero__title">Прокат картинга для всех возрастов</h1>
          <p class="hero__lead">
            Детские карты, взрослые модели, гоночные болиды и электрокарты. Адреналин и скорость в безопасной обстановке.
          </p>
          <div class="hero__actions">
            <RouterLink to="/catalog" class="btn btn--primary">Перейти в каталог</RouterLink>
          </div>
        </div>
        <div class="hero__panel" aria-hidden="true">
          <div class="hero__blob">🏎️</div>
          <ul class="hero__stats">
            <li><strong>4</strong> типа картов</li>
            <li><strong>8+</strong> моделей в прокате</li>
            <li><strong>7–18+</strong> лет</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section container">
      <h2 class="section__title">Типы картов</h2>
      <p v-if="loading" class="loading">Загрузка…</p>
      <div v-else class="cats">
        <RouterLink
          v-for="c in kartTypes"
          :key="c.id"
          :to="{ name: 'catalog', query: { cat: c.id } }"
          class="cats__item"
        >
          <span class="cats__icon">{{ c.icon }}</span>
          {{ c.name }}
        </RouterLink>
      </div>
    </section>

    <section class="section container section--tight">
      <h2 class="section__title">Популярные карты</h2>
      <p v-if="loading" class="loading">Загрузка…</p>
      <div v-else class="grid-products">
        <ProductCard v-for="p in featured" :key="p.id" :product="p" />
      </div>
      <p class="section__more">
        <RouterLink to="/catalog">Смотреть все товары →</RouterLink>
      </p>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding: 3rem 0 3.5rem;
  background: linear-gradient(160deg, rgba(229, 62, 62, 0.1) 0%, var(--color-bg) 60%);
}

.hero__grid {
  display: grid;
  gap: 2rem;
  align-items: center;
}

@media (min-width: 768px) {
  .hero__grid {
    grid-template-columns: 1fr 1fr;
  }
}

.hero__title {
  margin: 0 0 1rem;
  font-size: clamp(1.75rem, 4vw, 2.35rem);
  line-height: 1.2;
  color: var(--color-text);
}

.hero__lead {
  margin: 0 0 1.5rem;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--color-text-muted);
  max-width: 36rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.hero__panel {
  background: var(--color-surface);
  border-radius: 20px;
  padding: 1.75rem;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  text-align: center;
}

.hero__blob {
  font-size: 5rem;
  line-height: 1;
  margin-bottom: 1rem;
}

.hero__stats {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.95rem;
  color: var(--color-text-muted);
}

.hero__stats strong {
  color: var(--color-primary-dark);
}

.section {
  padding: 2.5rem 0;
}

.section--tight {
  padding-top: 0;
}

.section__title {
  margin: 0 0 1.25rem;
  font-size: 1.5rem;
}

.section__more {
  margin: 1.5rem 0 0;
  text-align: center;
}

.section__more a {
  font-weight: 600;
  color: var(--color-primary-dark);
  text-decoration: none;
}

.section__more a:hover {
  text-decoration: underline;
}

.cats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 0.75rem;
}

.cats__item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 1rem 1.1rem;
  border-radius: 14px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  text-decoration: none;
  color: var(--color-text);
  font-weight: 500;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.cats__item:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-sm);
}

.cats__icon {
  font-size: 1.5rem;
}

.grid-products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.25rem;
}

.loading {
  padding: 1.5rem;
  text-align: center;
  color: var(--color-text-muted);
}
</style>
