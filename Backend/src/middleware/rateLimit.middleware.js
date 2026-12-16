/*
    Protect and validate request
    backend/src/middleware/rateLimit.middleware.js
*/

const DEFAULT_WINDOW_MS = 15 * 60 * 1000;
const DEFAULT_MAX_REQUESTS = 100;

export const createRateLimiter = (options = {}) => {
    const windowMs = options.windowMs || DEFAULT_WINDOW_MS;
    const maxRequests = options.maxRequests || DEFAULT_MAX_REQUESTS;
    const message = options.message || 'Too many requests, please try again later.';
    const requests = new Map();

    return (req, res, next) => {
        const now = Date.now();
        const key = req.ip || req.socket?.remoteAddress || 'unknown';
        let record = requests.get(key);

        if (!record || now >= record.resetTime) {
            record = { count: 0, resetTime: now + windowMs };
        }

        record.count += 1;
        requests.set(key, record);

        const remaining = Math.max(0, maxRequests - record.count);
        res.setHeader('RateLimit-Limit', maxRequests);
        res.setHeader('RateLimit-Remaining', remaining);
        res.setHeader('RateLimit-Reset', Math.ceil(record.resetTime / 1000));

        if (record.count > maxRequests) {
            res.setHeader('Retry-After', Math.ceil((record.resetTime - now) / 1000));
            return res.status(429).json({ success: false, message });
        }

        next();
    };
};

const rateLimitMiddleware = createRateLimiter();

export default rateLimitMiddleware;