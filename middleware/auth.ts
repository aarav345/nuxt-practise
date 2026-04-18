export default defineNuxtRouteMiddleware((to) => {
    const authStore = useAuthStore();

    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        return navigateTo('/login');
    }

    const routeTenantId = to.params.tenantId as string;

    if (routeTenantId && authStore.user?.tenantId !== routeTenantId) {
        return navigateTo('/dashboard');
    }
});