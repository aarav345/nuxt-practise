<script setup lang="ts">

    definePageMeta({
        layout: 'default',
        middleware: ['guest'],
        guestOnly: true
    })

    const { $api } = useNuxtApp();

    const authStore = useAuthStore();
    const form = reactive({
        email: '',
        password: ''
    });

    const error = ref<string | null>(null);
    const pending = ref(false);

    async function handleLogin() {
      error.value = null;
      pending.value = true;

      try {
        const { user } = await $api('/api/auth/login', {
          method: 'POST',
          body: form
        });

        authStore.setUser(user);
        await navigateTo(`/dashboard/${user.tenantId}`);
      } catch (e: any) {
        error.value = e.data?.message ?? 'Login failed';
      } finally {
        pending.value = false;
      }

    }
</script>

<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="w-full max-w-md space-y-4 p-8 bg-white rounded-lg shadow">
      <h1 class="text-2xl font-bold">Sign In</h1>

      <div v-if="error" class="p-3 bg-red-50 text-red-600 rounded">
        {{ error }}
      </div>

      <div class="space-y-3">
        <input
          v-model="form.email"
          type="email"
          placeholder="Email"
          class="w-full border rounded px-3 py-2"
        />
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          class="w-full border rounded px-3 py-2"
        />
        <button
          :disabled="pending"
          class="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
          @click="handleLogin"
        >
          {{ pending ? 'Signing in...' : 'Sign In' }}
        </button>
      </div>

      <p class="text-sm text-gray-500">
        Try: admin@acme.com / password
      </p>
    </div>
  </div>
</template>