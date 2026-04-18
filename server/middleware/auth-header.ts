// server/middleware/auth-header.ts
// Runs on EVERY request — logs auth state (dev only)
// This is server middleware, not route middleware

export default defineEventHandler((event) => {
    const payload = getTokenFromEvent(event);
    // Attach to event context available in all headers
    event.context.auth = payload;
});

