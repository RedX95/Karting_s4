<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../store/cart'
import { storeToRefs } from 'pinia'

const cart = useCartStore()
const { lines, totalPrice, totalItems } = storeToRefs(cart)
</script>

<template>
  <div class="container page">
    <h1 class="page__title">Корзина</h1>

    <template v-if="totalItems === 0">
      <p class="empty">Корзина пуста. Загляните в <RouterLink to="/catalog">каталог</RouterLink>.</p>
    </template>

    <template v-else>
      <ul class="list">
        <li v-for="line in lines" :key="line.product.id" class="line">
          <div class="line__media">
            <img :src="line.product.imageUrl" :alt="line.product.title" class="line__image" />
          </div>
          <div class="line__info">
            <RouterLink :to="`/kart/${line.product.id}`" class="line__title">
              {{ line.product.title }}
            </RouterLink>
            <p class="line__price">{{ line.product.price }} ₽ × {{ line.qty }}</p>
          </div>
          <div class="line__qty">
            <label>
              <span class="visually-hidden">Количество</span>
              <input
                type="number"
                min="0"
                class="line__input"
                :value="line.qty"
                @change="cart.setQty(line.product.id, ($event.target).value)"
              />
            </label>
          </div>
          <p class="line__sum">{{ line.product.price * line.qty }} ₽</p>
          <button type="button" class="line__remove" @click="cart.remove(line.product.id)" title="Удалить">
            ×
          </button>
        </li>
      </ul>

      <div class="summary">
        <p class="summary__total">Итого: <strong>{{ totalPrice }} ₽</strong></p>
        <p class="summary__note">
          Бронирование картов сохраняется в базу данных PostgreSQL.
        </p>
        <div class="summary__actions">
          <RouterLink to="/checkout" class="btn btn--primary">Перейти к оформлению</RouterLink>
          <button type="button" class="btn btn--ghost" @click="cart.clear">Очистить корзину</button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.page {
  padding: 2rem 0 3rem;
}

.page__title {
  margin: 0 0 1.5rem;
  font-size: 1.75rem;
}

.empty {
  padding: 2rem;
  background: var(--color-bg-soft);
  border-radius: 14px;
  color: var(--color-text-muted);
}

.empty a {
  color: var(--color-primary-dark);
  font-weight: 600;
}

.list {
  list-style: none;
  margin: 0 0 2rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.line {
  display: grid;
  grid-template-columns: 56px 1fr auto auto auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 14px;
}

@media (max-width: 640px) {
  .line {
    grid-template-columns: 48px 1fr;
    grid-template-rows: auto auto;
  }

  .line__qty,
  .line__sum,
  .line__remove {
    grid-column: 2;
  }

  .line__remove {
    justify-self: end;
  }
}

.line__media {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  overflow: hidden;
}

.line__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.line__title {
  font-weight: 600;
  color: var(--color-text);
  text-decoration: none;
}

.line__title:hover {
  color: var(--color-primary-dark);
}

.line__price {
  margin: 0.25rem 0 0;
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.line__input {
  width: 4rem;
  padding: 0.4rem 0.5rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  font: inherit;
}

.line__sum {
  margin: 0;
  font-weight: 600;
  min-width: 4.5rem;
  text-align: right;
}

.line__remove {
  border: none;
  background: transparent;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  color: var(--color-text-muted);
  padding: 0.25rem;
}

.line__remove:hover {
  color: var(--color-accent);
}

.summary {
  padding: 1.5rem;
  border-radius: 16px;
  background: var(--color-primary-soft);
  border: 1px solid var(--color-border);
}

.summary__total {
  margin: 0 0 0.5rem;
  font-size: 1.15rem;
}

.summary__note {
  margin: 0 0 1rem;
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.summary__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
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
