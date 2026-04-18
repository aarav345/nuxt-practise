export default defineNuxtRouteMiddleware((to) => {
    const authStore = useAuthStore();

    const roles = to.meta.roles as string[] | undefined;
    // Role based access

    if (roles && !roles.includes(authStore.user?.role as string)) {
        return navigateTo('/dashboard');
    }

})