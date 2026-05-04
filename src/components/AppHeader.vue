<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../store/cart'
import { storeToRefs } from 'pinia'

const cart = useCartStore()
const { totalItems } = storeToRefs(cart)
</script>

<template>
  <header class="header">
    <div class="header__inner container">
      <RouterLink to="/" class="logo">
        <span class="logo__mark">K</span>
        <span class="logo__text">Обгони</span>
      </RouterLink>

      <nav class="nav" aria-label="Основное меню">
        <RouterLink class="nav__link" to="/">Главная</RouterLink>
        <RouterLink class="nav__link" to="/catalog">Каталог</RouterLink>
        <RouterLink class="nav__link" to="/about">О проекте</RouterLink>
        <RouterLink class="nav__link" to="/contacts">Контакты</RouterLink>
        <RouterLink class="nav__link nav__link--admin" to="/admin">Админка</RouterLink>
      </nav>

      <RouterLink to="/cart" class="cart-link" aria-label="Корзина">
        <span class="cart-link__icon" aria-hidden="true">🛒</span>
        <span v-if="totalItems > 0" class="cart-link__badge">{{ totalItems }}</span>
      </RouterLink>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

.header__inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-height: 4rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: var(--color-text);
  font-weight: 700;
  font-size: 1.15rem;
}

.logo__mark {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 1.1rem;
}

.nav {
  display: flex;
  gap: 0.25rem;
  margin-left: auto;
  flex-wrap: wrap;
}

.nav__link {
  padding: 0.5rem 0.85rem;
  border-radius: 10px;
  text-decoration: none;
  color: var(--color-text-muted);
  font-weight: 500;
  transition: background 0.15s, color 0.15s;
}

.nav__link:hover {
  color: var(--color-text);
  background: var(--color-bg-soft);
}

.nav__link.router-link-active {
  color: var(--color-primary-dark);
  background: var(--color-primary-soft);
}

.nav__link--admin {
  color: var(--color-primary);
  font-weight: 600;
}

.nav__link--admin:hover {
  color: var(--color-primary-hover);
}

.cart-link {
  position: relative;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 12px;
  background: var(--color-bg-soft);
  text-decoration: none;
  transition: transform 0.15s;
}

.cart-link:hover {
  transform: scale(1.05);
}

.cart-link__icon {
  font-size: 1.35rem;
}

.cart-link__badge {
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--color-accent);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  display: grid;
  place-items: center;
}

@media (max-width: 640px) {
  .nav {
    margin-left: 0;
    order: 3;
    width: 100%;
    justify-content: center;
  }

  .header__inner {
    flex-wrap: wrap;
  }

  .cart-link {
    margin-left: auto;
  }
}
</style>
