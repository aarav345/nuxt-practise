<template>
  <div>
    <div v-if="pending">Loading...</div>
    <div v-else-if="error">{{ error.message }}</div>
    <ul v-else>
      <li v-for="tenant in tenants" :key="tenant.id">
        <NuxtLink :to="`/dashboard/${tenant.id}/settings`">{{ tenant.name }} - {{ tenant.plan }}</NuxtLink>
      </li>
    </ul>
    <button @click="refresh()">Refresh</button>
  </div>
</template>

<script setup lang="ts">
    definePageMeta({
        layout: 'default',
        middleware: ['auth'],
        requiresAuth: true
    });

    // data is a Ref<Tenant[] | null> — always reactive
    const {data: tenants, pending, error, refresh} = await useFetch('/api/tenants');
</script>
