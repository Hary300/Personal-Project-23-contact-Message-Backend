const messageDocs = require('../docs/message.swagger');

const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Contact Form',
    version: '1.0.0',
    description: 'REST API for sending message',
  },
  paths: { ...messageDocs },
  servers: [
    {
      url: 'http://localhost:3000/api',
    },
    {
      url: 'https://personal-project-23-contact-message-backend-production.up.railway.app/api',
    },
  ],
  tags: [
    {
      name: 'Message',
      description: 'Message endpoint',
    },
  ],
  components: {
    schemas: {
      Message: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            example: 'Hary',
          },
          email: {
            type: 'string',
            example: 'Hary@example.com',
          },
          subject: {
            type: 'string',
            example: 'Job Offering',
          },
          message: {
            type: 'string',
            example: 'We have a good project. Would you like to join?',
          },
        },
      },
    },
  },
};

module.exports = swaggerSpec;
