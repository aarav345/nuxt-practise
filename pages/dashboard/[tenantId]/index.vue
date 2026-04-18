<!-- pages/dashboard/[tenantId]/index.vue -->
<script setup lang="ts">
definePageMeta({
  layout: 'dashboard',
  middleware: ['auth'],
  requiresAuth: true
})

const route = useRoute()
const tenantId = route.params.tenantId
</script>

<template>
  <div>
    <h1>Dashboard — {{ tenantId }}</h1>
  </div>
</template>