<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCartStore } from '../store/cart'
import { createBooking } from '../api'

const router = useRouter()
const cart = useCartStore()
const { totalItems, totalPrice, lines, cartItems } = storeToRefs(cart)

const form = ref({
  fullName: '',
  phone: '',
  comment: '',
  date: '',
  time: '',
  duration: 30,
})

const submitted = ref(false)
const bookingId = ref(null)
const error = ref('')
const submitting = ref(false)

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
]

const durations = [30, 60, 90, 120]

const grandTotal = computed(() => totalPrice.value)

async function placeOrder() {
  error.value = ''

  if (totalItems.value === 0) {
    error.value = 'Корзина пуста.'
    return
  }

  if (!form.value.fullName.trim() || !form.value.phone.trim()) {
    error.value = 'Заполните имя и телефон.'
    return
  }

  if (!form.value.date || !form.value.time) {
    error.value = 'Выберите дату и время проката.'
    return
  }

  submitting.value = true

  try {
    const customer = {
      fullName: form.value.fullName.trim(),
      phone: form.value.phone.trim(),
      comment: form.value.comment.trim(),
    }

    const startTime = new Date(`${form.value.date}T${form.value.time}`).toISOString()
    const durationMinutes = form.value.duration

    const items = cartItems.value

    const result = await createBooking(customer, items, startTime, durationMinutes)
    bookingId.value = result.id
    submitted.value = true
    cart.clear()
  } catch (e) {
    error.value = 'Ошибка при оформлении бронирования: ' + (e.message || 'попробуйте позже')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="container page">
    <h1 class="page__title">Оформление бронирования</h1>

    <template v-if="submitted">
      <div class="success">
        <h2 class="success__title">Бронирование оформлено!</h2>
        <p class="success__text">
          Ваше бронирование №{{ bookingId }} принято и сохранено в базу данных. Мы свяжемся с вами для подтверждения.
        </p>
        <RouterLink to="/" class="btn btn--primary">На главную</RouterLink>
      </div>
    </template>

    <template v-else>
      <p v-if="error" class="error">{{ error }}</p>

      <div class="layout">
        <form class="form" @submit.prevent="placeOrder">
          <div class="field">
            <label class="label" for="fullName">ФИО</label>
            <input id="fullName" v-model="form.fullName" class="input" autocomplete="name" />
          </div>

          <div class="field">
            <label class="label" for="phone">Телефон</label>
            <input id="phone" v-model="form.phone" type="tel" class="input" autocomplete="tel" />
          </div>

          <div class="field">
            <label class="label" for="comment">Комментарий</label>
            <textarea id="comment" v-model="form.comment" class="input" rows="4" />
          </div>

          <h3 class="form__section-title">Дата и время проката</h3>

          <div class="field">
            <label class="label" for="date">Дата</label>
            <input id="date" v-model="form.date" type="date" class="input" :min="new Date().toISOString().split('T')[0]" />
          </div>

          <div class="field">
            <label class="label" for="time">Время</label>
            <select id="time" v-model="form.time" class="input">
              <option value="">Выберите время</option>
              <option v-for="slot in timeSlots" :key="slot" :value="slot">{{ slot }}</option>
            </select>
          </div>

          <div class="field">
            <label class="label" for="duration">Длительность (минут)</label>
            <select id="duration" v-model="form.duration" class="input">
              <option v-for="d in durations" :key="d" :value="d">{{ d }} мин.</option>
            </select>
          </div>

          <button type="submit" class="btn btn--primary btn-wide" :disabled="submitting">
            {{ submitting ? 'Отправка…' : 'Забронировать' }}
          </button>

          <p class="hint">
            Бронирование сохранится в базу данных PostgreSQL.
          </p>
        </form>

        <aside class="summary">
          <h2 class="summary__title">Ваше бронирование</h2>

          <p v-if="totalItems === 0" class="empty">
            Корзина пуста. Перейдите в <RouterLink to="/catalog">каталог</RouterLink>.
          </p>

          <template v-else>
            <ul class="lines">
              <li v-for="line in lines" :key="line.product.id" class="line">
                <span class="line__title">{{ line.product.title }}</span>
                <span class="line__meta">× {{ line.qty }}</span>
                <span class="line__sum">{{ line.product.price * line.qty }} ₽</span>
              </li>
            </ul>

            <div class="totals">
              <p class="totals__row">
                <span>Товары</span>
                <strong>{{ totalPrice }} ₽</strong>
              </p>
              <p class="totals__row">
                <span>Доставка</span>
                <strong>{{ deliveryPrice }} ₽</strong>
              </p>
              <p class="totals__row totals__row--grand">
                <span>Итого</span>
                <strong>{{ grandTotal }} ₽</strong>
              </p>
            </div>
          </template>
        </aside>
      </div>
    </template>
  </div>
</template>

<style scoped>
.page {
  padding: 2rem 0 3rem;
}

.page__title {
  margin: 0 0 1.25rem;
  font-size: 1.75rem;
}

.field__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form__section-title {
  margin: 1.5rem 0 1rem;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
}

.layout {
  display: grid;
  gap: 1.5rem;
  align-items: start;
}

@media (min-width: 920px) {
  .layout {
    grid-template-columns: 1fr 360px;
  }
}

.form {
  padding: 1.25rem;
  border-radius: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

.field {
  margin-bottom: 0.9rem;
}

.label {
  display: block;
  margin: 0 0 0.35rem;
  font-weight: 600;
}

.input {
  width: 100%;
  padding: 0.65rem 0.8rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  font: inherit;
}

.input:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.btn-wide {
  width: 100%;
  justify-content: center;
}

.hint {
  margin: 0.75rem 0 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.summary {
  padding: 1.25rem;
  border-radius: 16px;
  background: var(--color-primary-soft);
  border: 1px solid var(--color-border);
}

.summary__title {
  margin: 0 0 1rem;
  font-size: 1.15rem;
}

.empty {
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1.6;
}

.empty a {
  color: var(--color-primary-dark);
  font-weight: 600;
  text-decoration: none;
}

.empty a:hover {
  text-decoration: underline;
}

.lines {
  list-style: none;
  margin: 0 0 1rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.line {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 0.5rem;
  font-size: 0.95rem;
}

.line__title {
  color: var(--color-text);
}

.line__meta {
  color: var(--color-text-muted);
}

.line__sum {
  font-weight: 700;
  color: var(--color-primary-dark);
}

.totals {
  border-top: 1px solid var(--color-border);
  padding-top: 0.9rem;
}

.totals__row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 0 0 0.4rem;
  color: var(--color-text);
}

.totals__row--grand {
  margin-top: 0.65rem;
  font-size: 1.05rem;
}

.error {
  padding: 0.9rem 1rem;
  border-radius: 14px;
  background: #fff3f3;
  border: 1px solid #ffd0d0;
  color: #7a1a1a;
  margin: 0 0 1rem;
}

.success {
  padding: 1.25rem;
  border-radius: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  max-width: 46rem;
}

.success__title {
  margin: 0 0 0.5rem;
  font-size: 1.35rem;
}

.success__text {
  margin: 0 0 1.25rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}
</style>
