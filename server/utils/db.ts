// This is your in-memory "database" — auto-imported in /server scope
import type { Tenant, User } from '~/types'


export const users: User[] = [
  { id: 'u1', email: 'admin@acme.com',   password: 'password', role: 'admin',   tenantId: 'acme' },
  { id: 'u2', email: 'manager@acme.com', password: 'password', role: 'manager', tenantId: 'acme' },
  { id: 'u3', email: 'admin@globex.com', password: 'password', role: 'admin',   tenantId: 'globex' },
]


export const tenants: Tenant[] = [
  { id: 'acme',    name: 'Acme Corp', plan: 'enterprise' },
  { id: 'globex',  name: 'Globex',    plan: 'pro' },
  { id: 'initech', name: 'Initech',   plan: 'starter' },
]

export function findUserByEmail(email: string): User | undefined {
    return users.find(u => u.email === email);
}

export function findUserById(id: string): User | undefined {
    return users.find(u => u.id === id);
}

