export interface TokenPayload {
    userId: string;
    tenantId: string;
    role: string;
}

// Mock JWT — base64 encode/decode (no real signing for now)
export function signToken(payload: TokenPayload): string {
    return btoa(JSON.stringify(payload))
}


export function verifyToken(token: string): TokenPayload | null {
    try {
        return JSON.parse(atob(token))
    } catch {
        return null
    }
}

export function getTokenFromEvent(event: any): TokenPayload | null {
    const cookie = getCookie(event, 'auth_token');
    if (!cookie) return null;
    return verifyToken(cookie);
}