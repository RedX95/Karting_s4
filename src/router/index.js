import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogView from '../views/CatalogView.vue'
import ProductView from '../views/ProductView.vue'
import CartView from '../views/CartView.vue'
import AboutView from '../views/AboutView.vue'
import CheckoutView from '../views/CheckoutView.vue'
import ContactsView from '../views/ContactsView.vue'
import AdminView from '../views/AdminView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Главная' } },
    { path: '/catalog', name: 'catalog', component: CatalogView, meta: { title: 'Каталог' } },
    {
      path: '/kart/:id',
      name: 'kart',
      component: ProductView,
      meta: { title: 'Карт' },
    },
    { path: '/cart', name: 'cart', component: CartView, meta: { title: 'Корзина' } },
    { path: '/checkout', name: 'checkout', component: CheckoutView, meta: { title: 'Оформление бронирования' } },
    { path: '/about', name: 'about', component: AboutView, meta: { title: 'О проекте' } },
    { path: '/contacts', name: 'contacts', component: ContactsView, meta: { title: 'Контакты' } },
    { path: '/admin', name: 'admin', component: AdminView, meta: { title: 'Админка' } },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const base = 'KartingPro — прокат картинга'
  document.title = to.meta.title ? `${to.meta.title} | ${base}` : base
})

export default router
