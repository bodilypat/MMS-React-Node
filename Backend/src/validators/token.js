/*
 * Validate incoming token data.
 * backend/src/validators/token.js
 */

/**
 * Extract and validate a Bearer token from an HTTP Authorization header.
 * @param {import('express').Request} req
 * @returns {{ valid: boolean, token?: string, message?: string }}
 */
export const validateToken = (req) => {
    const authorization = req?.headers?.authorization;

    if (typeof authorization !== 'string' || authorization.trim() === '') {
        return { valid: false, message: 'Authorization header is required' };
    }

    const match = authorization.trim().match(/^Bearer[\t ]+([^\s]+)$/i);

    if (!match) {
        return { valid: false, message: 'Authorization header must use the Bearer scheme' };
    }

    const token = match[1];

    if (!token) {
        return { valid: false, message: 'Token is required' };
    }

    return { valid: true, token };
};

/**
 * Express middleware for validating the Bearer token header.
 */
export const validateTokenMiddleware = (req, res, next) => {
    const result = validateToken(req);

    if (!result.valid) {
        return res.status(401).json({ success: false, message: result.message });
    }

    req.token = result.token;
    return next();
};
