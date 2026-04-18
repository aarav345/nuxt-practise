export default defineEventHandler((event) => {
    const payload = getTokenFromEvent(event);

    if (!payload) {
        throw createError({
            statusCode: 401,
            message: 'Unauthorized'
        })
    };

    const user = findUserById(payload.userId);

    if (!user) {
        deleteCookie(event, 'auth_token');
        throw createError({
            statusCode: 401,
            message: 'Invalid session.'
        })
    };

    const { password: _, ...safeUser } = user;
    return { user: safeUser }
})