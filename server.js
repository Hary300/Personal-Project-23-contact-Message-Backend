const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDb = require('./src/config/database');
const messageRoutes = require('./src/routes/message.routes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/config/swagger');

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    method: ['POST', 'GET'],
  })
);
app.use(express.json());

connectDb();

app.get('/', (req, res) => {
  res.send('Hello there, this is server');
});

app.post('/api', messageRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
