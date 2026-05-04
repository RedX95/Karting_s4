import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref({})

  const totalItems = computed(() =>
    Object.values(items.value).reduce((a, b) => a + b.qty, 0),
  )

  const lines = computed(() =>
    Object.values(items.value).filter((line) => line.qty > 0),
  )

  const totalPrice = computed(() =>
    lines.value.reduce((sum, line) => sum + line.product.price * line.qty, 0),
  )

  const cartItems = computed(() =>
    lines.value.map((line) => ({
      kartId: line.product.id,
      qty: line.qty,
    })),
  )

  function add(product, amount = 1) {
    const id = Number(product.id)
    const prev = items.value[id]
    const qty = (prev?.qty ?? 0) + amount
    const next = { ...items.value, [id]: { product, qty } }
    items.value = next
  }

  function setQty(productId, qty) {
    const id = Number(productId)
    const n = Math.max(0, Math.floor(Number(qty)))
    const next = { ...items.value }
    if (n === 0 || !next[id]) delete next[id]
    else next[id] = { ...next[id], qty: n }
    items.value = next
  }

  function remove(productId) {
    const id = Number(productId)
    const next = { ...items.value }
    delete next[id]
    items.value = next
  }

  function clear() {
    items.value = {}
  }

  return {
    items,
    totalItems,
    lines,
    totalPrice,
    cartItems,
    add,
    setQty,
    remove,
    clear,
  }
})
