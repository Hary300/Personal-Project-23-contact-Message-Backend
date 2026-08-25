const { sendError } = require('../helpers/response');

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const error = result.error.issues;

      return sendError(res, 400, 'Validation failed', error);
    }

    res.body = result.data;
    next();
  };
}

module.exports = validate;
