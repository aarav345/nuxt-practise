export default defineEventHandler(async (event) => {
    const body = await readBody<{email: string; password: string}>(event);

    if (!body.email || !body.password) {
        throw createError({
            statusCode: 400,
            message: 'Email and password required.'
        })
    }

    const user = findUserByEmail(body.email);

    if (!user || user.password !== body.password ) {
        throw createError({
            statusCode: 401,
            message: 'Invalid credentials.'
        })
    }


    const token = signToken({
        userId: user.id,
        tenantId: user.tenantId,
        role: user.role
    });

    // HTTP only cookie -- not accessible via JS (XSS protection)
    setCookie(
        event, 'auth_token', token, {
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 30 // 24 hours
        }
    );

    const { password: _, ...safeUser } = user;
    return { user: safeUser }
})