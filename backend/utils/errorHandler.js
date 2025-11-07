// Basic centralized error handler middleware
module.exports = (err, req, res, next) => {
  console.error(err); // helpful for debugging
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Server error'
  });
};
