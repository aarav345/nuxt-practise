<!-- components/dashboard/Sidebar.vue -->
<script setup lang="ts">
const authStore = useAuthStore()
</script>

<template>
  <aside class="w-64 bg-white border-r p-4 flex flex-col justify-between h-screen">
    <nav class="space-y-2">
      <NuxtLink to="/dashboard" active-class="font-bold text-blue-600">
        Overview
      </NuxtLink>
      <NuxtLink
        :to="`/dashboard/${authStore.user?.tenantId}/settings`"
        active-class="font-bold text-blue-600"
      >
        Settings
      </NuxtLink>
    </nav>

    <button
      class="text-sm text-red-500 hover:underline text-left"
      @click="authStore.logout()"
    >
      Logout
    </button>
  </aside>
</template>