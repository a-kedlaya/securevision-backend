const express = require('express');
const router = express.Router();
const { scanController, historyController } = require('../controllers/scanController');

router.post('/', scanController);
router.get('/history', historyController);

module.exports = router;
