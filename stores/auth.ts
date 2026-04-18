import type { User } from '~/types';

export const useAuthStore = defineStore('auth', () => {
    const user = ref<Omit<User, 'password'> | null>(null);
    const { $api } = useNuxtApp()


    const isAuthenticated = computed(() =>  !!user.value);
    const isAdmin = computed(() => user.value?.role === 'admin');

    function setUser(u: Omit<User, 'password'> | null) {
        user.value = u;
    }

    async function logout() {
        await $api('/api/auth/logout', { method: 'POST' });
        user.value = null;
        return navigateTo('/login')
    }

    return { user, isAuthenticated, isAdmin, setUser, logout};
});