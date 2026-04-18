// Runs on both server and client and populates store from cookie
export default defineNuxtPlugin(async () => {
    const authStore = useAuthStore();

    const api = $fetch.create({
        onResponseError({ response }) {
            if (response.status === 401 ) {
                authStore.setUser(null);
                navigateTo('/login');
            }
        }
    });

    return {
        provide: { api }
    }
})