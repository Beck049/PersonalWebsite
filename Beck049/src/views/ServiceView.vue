<script setup lang="ts">
import ServiceList from '../components/ServiceList.vue'
</script>
<template>
  <div class="service">
    <h1>Service List</h1>
    <ServiceList />
  </div>
</template>

<style scoped>
.service {
  padding: 3rem;
  background: var(--bg-color-1);
  min-height: 100vh;
}
h1 {
  font-family: var(--font-mono);
  font-size: 3.2rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 2rem;
  color: var(--gray-text);
}
</style>