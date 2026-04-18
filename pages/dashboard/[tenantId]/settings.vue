<script setup lang="ts">
    definePageMeta({
        layout: 'dashboard',
        middleware: ['auth', 'role-guard'],
        roles: ['admin']
    });

    const { $api } = useNuxtApp()
    
    const route = useRoute();
    const tenantId = route.params.tenantId;

    // useAsyncData when you need a custom key or non-URL async logic
    // Key must be unique across your app - route-based keys are a good pattern
    const { data, pending, error } = await useAsyncData(
        `tenant-${tenantId}`, // cache key
        async () => {
            const [tenant, stats] = await Promise.all([
                $api(`/api/tenants/${tenantId}`),
                $api(`/api/tenants/${tenantId}/stats`)
            ])

            return {
                tenant,
                stats
            }
        }
    )

    // $fetch is fine inside useAsyncData — useAsyncData provides the SSR wrapper
</script>

<template>
    <div v-if="data">
        <h1>{{ data.tenant.name }} Settings</h1>
        <p>Plan: {{ data.tenant.plan }}</p>

        <ul>
            <li>Users: {{ data.stats.totalUsers }}</li>
            <li>Active Users: {{ data.stats.activeUsers }}</li>
            <li>Revenue: {{ data.stats.revenue }}</li>
        </ul>
    </div>
    <div v-else-if="error">Tenant not found.</div>
</template>

