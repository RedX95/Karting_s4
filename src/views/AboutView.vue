<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="container page">
    <h1 class="page__title">О проекте</h1>

    <div class="prose">
      <p>
        <strong>Обгони</strong> — учебный сайт бронирования картинга для курсового проекта.
        Фронтенд на Vue 3, бэкенд на Node.js/Express, база данных PostgreSQL.
      </p>
      <p>
        Система позволяет просматривать каталог картов, выбирать по типу и характеристикам,
        добавлять в корзину и оформлять бронирование. Все данные сохраняются в базе данных.
      </p>

      <h2>Технологии</h2>
      <ul>
        <li>Vue 3 + Vite — фронтенд фреймворк</li>
        <li>Pinia — управление состоянием (корзина)</li>
        <li>Vue Router — навигация</li>
        <li>Node.js + Express — API сервер</li>
        <li>PostgreSQL — база данных</li>
        <li>pg — драйвер PostgreSQL</li>
      </ul>

      <p>
        <RouterLink to="/catalog">Перейти в каталог →</RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 2rem 0 3rem;
}

.page__title {
  margin: 0 0 1.5rem;
}

.prose {
  max-width: 64ch;
  margin: 0 auto;
  text-align: left;
  display: grid;
  gap: 1rem;
}

.prose a {
  color: var(--color-primary-dark);
  font-weight: 600;
  text-decoration: none;
}

.prose a:hover {
  text-decoration: underline;
}

.prose ul {
  margin: 0;
  padding-left: 1.2rem;
}
</style>
