
const express = require('express');
const router = express.Router();
const { createReturn, getReturns, updateReturnStatus } = require('../controllers/returnController');

// Public route for demo (should be protected in prod)
router.post('/', createReturn);
router.get('/', getReturns);
router.put('/:id', updateReturnStatus);

module.exports = router;
