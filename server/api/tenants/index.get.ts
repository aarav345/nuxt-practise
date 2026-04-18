const tenants = [
  { id: 'acme', name: 'Acme Corp', plan: 'enterprise' },
  { id: 'globex', name: 'Globex', plan: 'pro' },
  { id: 'initech', name: 'Initech', plan: 'starter' },
]

export default defineEventHandler((event) => {
    const auth = event.context.auth;

    if (!auth) {
        throw createError({
            statusCode: 401,
            message: 'Unauthorized'
        })
    };

    // Tenant scoped: only return the user's tenant
    return tenants.filter(t => t.id === auth.tenantId);
})