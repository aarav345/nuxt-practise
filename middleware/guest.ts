export default defineNuxtRouteMiddleware((to) => {
    const authStore = useAuthStore();

    // Guest only pages (like login)
    if (to.meta.guestOnly && authStore.isAuthenticated ) {
        return navigateTo('/dashboard');
    }


    if (authStore.isAuthenticated) {
        const tenantId = authStore.user?.tenantId;
        return navigateTo(`/dashboard/${tenantId}`);
    }
});