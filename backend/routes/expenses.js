const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Expense = require('../models/Expense');
const User = require('../models/User');

/**
 * Retrieves all registered expenses for the currently authenticated user.
 * Route: GET /api/expenses
 * Access: Private
 */
router.get('/', protect, async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, expenses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Persists a new expense or income record for the authenticated user.
 * Route: POST /api/expenses
 * Access: Private
 */
router.post('/', protect, async (req, res) => {
  try {
    const { name, cost, type } = req.body;
    if (!name || cost === undefined)
      return res.status(400).json({ success: false, message: 'Name and cost are required' });

    const expense = await Expense.create({
      user: req.user._id,
      name,
      cost: parseFloat(cost),
      type: type || 'expense',
    });

    res.status(201).json({ success: true, expense });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Removes a specific expense by ID, provided the user holds ownership.
 * Route: DELETE /api/expenses/:id
 * Access: Private
 */
router.delete('/:id', protect, async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, user: req.user._id });
    if (!expense)
      return res.status(404).json({ success: false, message: 'Expense not found' });

    await expense.deleteOne();
    res.json({ success: true, message: 'Expense deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Modifies the base monthly income figure for the user profile.
 * Route: PUT /api/expenses/income
 * Access: Private
 */
router.put('/income', protect, async (req, res) => {
  try {
    const { income } = req.body;
    if (income === undefined || isNaN(income))
      return res.status(400).json({ success: false, message: 'Valid income value is required' });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { income: parseFloat(income) },
      { new: true }
    );

    res.json({ success: true, income: user.income });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
