const Message = require('../models/message');
const { sendError, sendSuccess } = require('../helpers/response');

async function addMessage(req, res) {
  try {
    const newMessage = await Message.create(req.body);

    return sendSuccess(
      res,
      201,
      'New Message delivered successfully',
      newMessage
    );
  } catch (err) {
    return sendError(res, 500, 'Internal server error', err);
  }
}

module.exports = addMessage;
