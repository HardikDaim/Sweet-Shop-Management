const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  getSweets,
  searchSweets,
  getSweetById,
  createSweet,
  updateSweet,
  deleteSweet
} = require('../controllers/sweetController');

router.route('/')
  .get(protect, getSweets)
  .post(protect, admin, createSweet);

router.route('/search')
  .get(protect, searchSweets);

router.route('/:id')
  .get(protect, getSweetById)
  .put(protect, admin, updateSweet)
  .delete(protect, admin, deleteSweet);

module.exports = router;