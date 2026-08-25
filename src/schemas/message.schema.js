const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  message: String,
  query: String,
  consent: String,
});

module.exports = MessageSchema;
