const { z } = require('zod');

const messageSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
  query: z.string(),
  consent: z.string(),
});

module.exports = messageSchema;
