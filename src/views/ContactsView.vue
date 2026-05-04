<script setup>
</script>

<template>
  <div class="container page">
    <h1 class="page__title">Контакты</h1>

    <div class="card">
      <p class="card__lead">
        Мы находимся на картинг-треке. Прокат осуществляется на месте — приезжайте и выбирайте время.
      </p>

      <div class="grid">
        <div class="item">
          <p class="item__title">Адрес</p>
          <p class="item__value">г. Ваш город, Картинг-трек «Обгони», ул. Примерная, 1</p>
        </div>

        <div class="item">
          <p class="item__title">Телефон</p>
          <p class="item__value">+7 (900) 000-00-00</p>
        </div>

        <div class="item">
          <p class="item__title">Часы работы</p>
          <p class="item__value">Ежедневно 09:00 – 21:00</p>
        </div>

        <div class="item">
          <p class="item__title">Email</p>
          <p class="item__value">info@obgoni.local</p>
        </div>
      </div>

      <p class="card__note">
        Для курсового проекта данные вымышленные.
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

.card {
  max-width: 860px;
  margin: 0 auto;
  padding: 1.25rem;
  border-radius: 16px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  text-align: left;
}

.card__lead {
  margin: 0 0 1rem;
  color: var(--color-text);
  line-height: 1.6;
}

.grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 720px) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }
}

.item {
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: var(--color-bg-soft);
  border: 1px solid var(--color-border);
}

.item__title {
  margin: 0 0 0.25rem;
  font-size: 0.85rem;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.item__value {
  margin: 0;
  font-weight: 600;
  color: var(--color-text);
}

.card__note {
  margin: 1rem 0 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}
</style>
