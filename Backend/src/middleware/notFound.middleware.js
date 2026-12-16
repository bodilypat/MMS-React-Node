/* 
    Protect and validate request.
    backend/src/middleware/notFound.middleware.js
*/

const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
};

export default notFound;
