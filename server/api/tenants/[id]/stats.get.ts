// { tenantId, totalUsers: number, activeUsers: number, revenue: number }

const tenantStats = [
  { id: 'acme', totalUsers: 10, activeUsers: 2, revenue: 1000 },
  { id: 'globex', totalUsers: 20, activeUsers: 10, revenue: 2000 },
  { id: 'initech', totalUsers: 5, activeUsers: 2, revenue: 500 },
];

export default defineEventHandler((event) => {
    const id = getRouterParam(event, 'id');
    const tenantStat = tenantStats.find(t => t.id === id);

    if (!tenantStat) {
        throw createError({
          statusCode: 404,
          message: 'Tenant not found.'
        })
    }

    return tenantStat
})