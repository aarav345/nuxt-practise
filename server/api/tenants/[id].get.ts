// server/api/tenants/[id].get.ts
// GET /api/tenants/:id

const tenants = [
  { id: 'acme', name: 'Acme Corp', plan: 'enterprise' },
  { id: 'globex', name: 'Globex', plan: 'pro' },
  { id: 'initech', name: 'Initech', plan: 'starter' },
]

export default defineEventHandler((event) => {
    const id = getRouterParam(event, 'id');
    const tenant = tenants.find(t => t.id === id);

    if (!tenant) {
        throw createError({
            statusCode: 404,
            message: 'Tenant not found.'
        })
    };

    return tenant;
})