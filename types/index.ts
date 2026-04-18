export interface Tenant {
    id: string;
    name: string;
    plan: 'starter' | 'pro' | 'enterprise'
}

export interface User {
    id: string,
    email: string,
    password: string,
    role: 'admin' | 'manager' | 'viewer',
    tenantId: string
}

export interface TenantStats {
    id: string;
    totalUsers: number;
    activeUsers: number;
    revenue: number;
}

export interface ApiError {
    statusCode: number;
    message: string;
}