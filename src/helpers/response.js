function sendSuccess(res, statusCode, message, data) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

function sendError(res, statusCode, message, error) {
  return res.status(statusCode).json({
    success: false,
    message,
    error,
  });
}

module.exports = {
  sendSuccess,
  sendError,
};
