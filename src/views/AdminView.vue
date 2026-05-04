<script setup>
import { ref, onMounted } from 'vue'
import { fetchAdminBookings, deleteBooking } from '../api'

const bookings = ref([])
const loading = ref(true)
const error = ref('')

async function loadBookings() {
  loading.value = true
  try {
    bookings.value = await fetchAdminBookings()
  } catch (e) {
    error.value = 'Ошибка загрузки бронирований: ' + (e.message || 'неизвестная ошибка')
  } finally {
    loading.value = false
  }
}

async function handleDelete(id) {
  if (!confirm('Удалить это бронирование?')) return
  try {
    await deleteBooking(id)
    bookings.value = bookings.value.filter((b) => b.id !== id)
  } catch (e) {
    alert('Ошибка удаления: ' + (e.message || 'неизвестная ошибка'))
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

onMounted(loadBookings)
</script>

<template>
  <div class="container page">
    <h1 class="page__title">Админка: Бронирования</h1>

    <p v-if="loading" class="loading">Загрузка…</p>
    <p v-else-if="error" class="error">{{ error }}</p>

    <div v-else-if="bookings.length === 0" class="empty">Бронирований нет</div>

    <div v-else class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Дата создания</th>
            <th>Дата/время проката</th>
            <th>Длительность</th>
            <th>Клиент</th>
            <th>Телефон</th>
            <th>Сумма</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in bookings" :key="b.id">
            <td>{{ b.id }}</td>
            <td>{{ formatDate(b.createdAt) }}</td>
            <td>{{ formatDate(b.startTime) }}</td>
            <td>{{ b.durationMinutes }} мин</td>
            <td>{{ b.fullName }}</td>
            <td>{{ b.phone }}</td>
            <td>{{ b.items.reduce((sum, i) => sum + i.price * i.qty, 0) }} ₽</td>
            <td>
              <button type="button" class="btn btn--danger btn--small" @click="handleDelete(b.id)">
                Удалить
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="bookings.length > 0" class="admin-details">
      <h2 class="admin-details__title">Детали бронирований</h2>
      <div v-for="b in bookings" :key="'detail-' + b.id" class="admin-details__card">
        <h3 class="admin-details__card-title">Бронирование #{{ b.id }}</h3>
        <p><strong>Клиент:</strong> {{ b.fullName }}</p>
        <p><strong>Телефон:</strong> {{ b.phone }}</p>
        <p v-if="b.comment"><strong>Комментарий:</strong> {{ b.comment }}</p>
        <p><strong>Дата проката:</strong> {{ formatDate(b.startTime) }}</p>
        <p><strong>Длительность:</strong> {{ b.durationMinutes }} мин</p>
        <p><strong>Карты:</strong></p>
        <ul>
          <li v-for="item in b.items" :key="item.kartId">
            {{ item.title }} × {{ item.qty }} = {{ item.price * item.qty }} ₽
          </li>
        </ul>
        <p><strong>Итого:</strong> {{ b.items.reduce((sum, i) => sum + i.price * i.qty, 0) }} ₽</p>
      </div>
    </div>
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

.loading,
.error,
.empty {
  padding: 2rem;
  text-align: center;
  color: var(--color-text-muted);
}

.error {
  color: #d32f2f;
}

.admin-table-wrapper {
  overflow-x: auto;
  margin-bottom: 2rem;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--color-surface);
  border-radius: 8px;
  overflow: hidden;
}

.admin-table th,
.admin-table td {
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}

.admin-table th {
  background: var(--color-bg-soft);
  font-weight: 600;
  font-size: 0.9rem;
}

.admin-table tr:last-child td {
  border-bottom: none;
}

.btn--danger {
  background: #d32f2f;
  color: white;
}

.btn--danger:hover {
  background: #b71c1c;
}

.btn--small {
  padding: 0.35rem 0.75rem;
  font-size: 0.85rem;
}

.admin-details {
  margin-top: 2rem;
}

.admin-details__title {
  margin: 0 0 1rem;
  font-size: 1.25rem;
}

.admin-details__card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 1.25rem;
  margin-bottom: 1rem;
}

.admin-details__card-title {
  margin: 0 0 0.75rem;
  font-size: 1rem;
  font-weight: 600;
}

.admin-details__card p {
  margin: 0.35rem 0;
}

.admin-details__card ul {
  margin: 0.5rem 0 0.5rem 1.25rem;
  padding: 0;
}

.admin-details__card li {
  margin-bottom: 0.25rem;
}
</style>
