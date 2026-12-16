/* 
    Protect and validate request
    backend/src/middleware/auth.middleware.js
 */

import jwt from 'jsonwebtoken';

const protect = (req, res, next) => {
    const authorization = req.headers.authorization;
    const [scheme, token] = authorization?.trim().split(/\s+/) ?? [];

    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ message: 'Authentication required' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({ message: 'Authentication is not configured' });
    }

    try {
        req.user = jwt.verify(token, secret);
        return next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};

export { protect };