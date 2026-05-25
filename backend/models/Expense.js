const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Expense name is required'],
      trim: true,
    },
    cost: {
      type: Number,
      required: [true, 'Expense cost is required'],
      min: [0, 'Cost cannot be negative'],
    },
    type: {
      type: String,
      enum: ['expense', 'income'],
      default: 'expense',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Expense', expenseSchema);
