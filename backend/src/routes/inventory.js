const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const { purchaseSweet, restockSweet } = require('../controllers/inventoryController');

router.post('/:id/purchase', protect, purchaseSweet);
router.post('/:id/restock', protect, admin, restockSweet);

module.exports = router;