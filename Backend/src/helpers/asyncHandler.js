/*
    Shared functions and responses.
    backend/src/helpers/asyncHandler.js
*/

const asyncHandler = (handler) => (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
};

export default asyncHandler;
