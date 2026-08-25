const messageDocs = {
  '/messages': {
    post: {
      tags: ['Message'],
      summary: 'Send Message',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['name', 'email', 'subject', 'message'],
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
      },
      responses: {
        201: {
          description: 'Message delivered successfully',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: {
                    type: 'boolean',
                    example: true,
                  },
                  message: {
                    type: 'string',
                    example: 'Message delivered successfully',
                  },
                  data: {
                    $ref: '#/components/schemas/Message',
                  },
                },
              },
            },
          },
        },
        400: {
          description: 'Invalid request',
        },
      },
    },
  },
};

module.exports = messageDocs;
