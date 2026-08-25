const { Router } = require('express');
const validate = require('../middlewares/validate');
const addMessage = require('../controllers/message.controller');
const messageSchema = require('../validators/message.validator');

const router = Router();

router.post('/messages', validate(messageSchema), addMessage);

module.exports = router;
