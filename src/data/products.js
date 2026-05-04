/** Мок-данные каталога (позже замените запросами к PostgreSQL API) */
export const categories = [
  { id: 'mixes', name: 'Молочные смеси', icon: '🍼' },
  { id: 'porridge', name: 'Каши', icon: '🥣' },
  { id: 'puree', name: 'Пюре', icon: '🍎' },
  { id: 'drinks', name: 'Соки и вода', icon: '🧃' },
  { id: 'snacks', name: 'Печенье и снеки', icon: '🍪' },
]

export const products = [
  {
    id: 1,
    title: 'Смесь адаптированная 1, 400 г',
    categoryId: 'mixes',
    price: 689,
    weight: '400 г',
    ageFromMonths: 0,
    description:
      'Сухая молочная смесь для детей с рождения. Сбалансированный состав витаминов и минералов.',
    accent: '#7eb8da',
  },
  {
    id: 2,
    title: 'Смесь антирефлюксная, 400 г',
    categoryId: 'mixes',
    price: 749,
    weight: '400 г',
    ageFromMonths: 0,
    description: 'Для детей с частым срыгиванием. Рекомендуется по назначению педиатра.',
    accent: '#a8d4e6',
  },
  {
    id: 3,
    title: 'Каша молочная рисовая, 200 г',
    categoryId: 'porridge',
    price: 129,
    weight: '200 г',
    ageFromMonths: 4,
    description: 'Без глютена. Удобно готовить — достаточно развести тёплой водой или смесью.',
    accent: '#f4d58d',
  },
  {
    id: 4,
    title: 'Каша гречневая с фруктами, 200 г',
    categoryId: 'porridge',
    price: 145,
    weight: '200 г',
    ageFromMonths: 6,
    description: 'С кусочками сублимированных фруктов. Без добавления сахара.',
    accent: '#e8c547',
  },
  {
    id: 5,
    title: 'Пюре яблоко-груша, 90 г',
    categoryId: 'puree',
    price: 79,
    weight: '90 г',
    ageFromMonths: 4,
    description: '100% фрукты без консервантов. Удобная дой-пак упаковка.',
    accent: '#f4a261',
  },
  {
    id: 6,
    title: 'Пюре овощное «Овощное ассорти», 100 г',
    categoryId: 'puree',
    price: 85,
    weight: '100 г',
    ageFromMonths: 6,
    description: 'Морковь, кабачок, брокколи. Подходит для первого прикорма.',
    accent: '#90be6d',
  },
  {
    id: 7,
    title: 'Сок яблочный осветлённый, 200 мл',
    categoryId: 'drinks',
    price: 59,
    weight: '200 мл',
    ageFromMonths: 4,
    description: 'Без добавления сахара. Тетра-пак с трубочкой.',
    accent: '#ffd166',
  },
  {
    id: 8,
    title: 'Детская вода, 1 л',
    categoryId: 'drinks',
    price: 49,
    weight: '1 л',
    ageFromMonths: 0,
    description: 'Низкая минерализация. Подходит для питья и приготовления смесей.',
    accent: '#48cae4',
  },
  {
    id: 9,
    title: 'Печенье детское «Звёздочки», 120 г',
    categoryId: 'snacks',
    price: 99,
    weight: '120 г',
    ageFromMonths: 8,
    description: 'Растворяется во рту. Удобно для прорезывания зубов.',
    accent: '#dda15e',
  },
  {
    id: 10,
    title: 'Кукурузные палочки без сахара, 35 г',
    categoryId: 'snacks',
    price: 65,
    weight: '35 г',
    ageFromMonths: 10,
    description: 'Хрустящий перекус. Без искусственных красителей.',
    accent: '#bc6c25',
  },
]

export function getProductById(id) {
  const n = Number(id)
  return products.find((p) => p.id === n) ?? null
}

export function getCategoryById(id) {
  return categories.find((c) => c.id === id) ?? null
}
