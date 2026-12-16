/* 
    Protect and validate request.
    backend/src/middleware/role.middleware.js
 */

const authorizeRoles = (...allowedRoles) => (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: 'Authentication required.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ message: 'Access denied.' });
    }

    return next();
};

module.exports = authorizeRoles;
