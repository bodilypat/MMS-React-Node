/*
    Shared functions and responses.
    backend/src/helpers/asyncHandler.js
*/

const asyncHandler = (handler) => (req, res, next) =>
    Promise.resolve()
        .then(() => handler(req, res, next))
        .catch(next);

export default asyncHandler;
