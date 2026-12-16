/* 
    Protect and validate request.
    backend/src/middleware/error.middleware.js
*/

const errorMiddleware = (err, req, res, next) => {
    void req;
    void next;

    const statusCode = err.statusCode || err.status ||
        (res.statusCode !== 200 ? res.statusCode : 500);

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
        ...(process.env.NODE_ENV === "development" && { stack: err.stack })
    });
};

export default errorMiddleware;
