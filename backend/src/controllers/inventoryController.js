const Sweet = require('../models/Sweet');

// @desc    Purchase a sweet
// @route   POST /api/sweets/:id/purchase
// @access  Private
const purchaseSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    if (sweet.quantity <= 0) {
      return res.status(400).json({ message: 'Sweet is out of stock' });
    }

    sweet.quantity -= 1;
    const updatedSweet = await sweet.save();
    
    res.json({
      message: 'Purchase successful',
      sweet: updatedSweet
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Restock a sweet
// @route   POST /api/sweets/:id/restock
// @access  Private/Admin
const restockSweet = async (req, res) => {
  try {
    const { quantity } = req.body;
    
    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: 'Please provide a valid quantity' });
    }

    const sweet = await Sweet.findById(req.params.id);
    
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    sweet.quantity += Number(quantity);
    const updatedSweet = await sweet.save();
    
    res.json({
      message: 'Restock successful',
      sweet: updatedSweet
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { purchaseSweet, restockSweet };