const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDb = require('./src/config/database');
const validate = require('./src/middlewares/validate');
const messageSchema = require('./src/validators/message.validator');
const messageRoutes = require('./src/routes/message.routes');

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

app.post('/api', validate(messageSchema), messageRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
