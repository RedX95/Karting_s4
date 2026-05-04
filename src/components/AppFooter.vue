<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <p class="footer__brand">Обгони — прокат картинга для всех возрастов</p>
      <p class="footer__note">
        Учебный проект (курсовая). Цены и услуги вымышленные.
      </p>
      <p class="footer__copy">© {{ year }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: auto;
  padding: 2rem 0;
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
}

.footer__inner {
  text-align: center;
}

.footer__brand {
  font-weight: 600;
  margin: 0 0 0.5rem;
  color: var(--color-text);
}

.footer__note {
  margin: 0 0 0.75rem;
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.footer__copy {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}
</style>
