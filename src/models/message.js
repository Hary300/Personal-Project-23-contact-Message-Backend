const MessageSchema = require('../schemas/message.schema');
const mongoose = require('mongoose');

const Message = mongoose.model('Message', MessageSchema);

module.exports = Message;
