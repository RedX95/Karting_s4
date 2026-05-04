<script setup>
import { RouterLink } from 'vue-router'

const props = defineProps({
  product: { type: Object, required: true },
})
</script>

<template>
  <article class="card">
    <RouterLink :to="`/kart/${product.id}`" class="card__media">
      <img :src="product.imageUrl" :alt="product.title" class="card__image" loading="lazy" />
    </RouterLink>
    <div class="card__body">
      <p class="card__cat">{{ product.kartTypeName }}</p>
      <RouterLink :to="`/kart/${product.id}`" class="card__title">{{ product.title }}</RouterLink>
      <p class="card__meta">от {{ product.minAge }} лет · {{ product.maxSpeed }}</p>
      <div class="card__row">
        <span class="card__price">{{ product.price }} ₽</span>
        <RouterLink :to="`/kart/${product.id}`" class="card__btn">Подробнее</RouterLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  border-radius: 16px;
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.2s, transform 0.2s;
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.card__media {
  display: block;
  aspect-ratio: 4 / 3;
  text-decoration: none;
  overflow: hidden;
}

.card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.card:hover .card__image {
  transform: scale(1.05);
}

.card__body {
  padding: 1rem 1.1rem 1.15rem;
}

.card__cat {
  margin: 0 0 0.35rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
}

.card__title {
  display: block;
  margin: 0 0 0.35rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
  text-decoration: none;
  line-height: 1.35;
}

.card__title:hover {
  color: var(--color-primary-dark);
}

.card__meta {
  margin: 0 0 0.85rem;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.card__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.card__price {
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--color-primary-dark);
}

.card__btn {
  padding: 0.45rem 0.9rem;
  border-radius: 10px;
  background: var(--color-primary-soft);
  color: var(--color-primary-dark);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.15s;
}

.card__btn:hover {
  background: var(--color-primary);
  color: #fff;
}
</style>
