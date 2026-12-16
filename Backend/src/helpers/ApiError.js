/* 
    Shared functions and responses.
    backend/src/helpers/ApiError.js
*/

class ApiError extends Error {
    constructor(statusCode, message, isOperational = true, stack = "") {
        super(message);

        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.isOperational = isOperational;

        if (stack) {
            this.stack = stack;
        } else if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export default ApiError;
