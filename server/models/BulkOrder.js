const mongoose = require('mongoose');

const bulkOrderSchema = new mongoose.Schema(
  {
    businessName: {
      type: String,
      required: [true, 'Business Name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'Complete Address is required'],
      trim: true,
    },
    product: {
      type: String,
      required: [true, 'Product selection is required'],
      trim: true,
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity in packs is required'],
      min: [1, 'Quantity must be at least 1 pack'],
    },
    frequency: {
      type: String,
      required: [true, 'Required frequency is required'],
      enum: {
        values: ['One-time', 'Weekly', 'Monthly', 'Regular Bulk Supply'],
        message: '{VALUE} is not a valid frequency',
      },
    },
    makingMethod: {
      type: String,
      required: [true, 'Preferred making method is required'],
      enum: {
        values: ['Manual (Hand-made)', 'Machine-made'],
        message: '{VALUE} is not a valid making method',
      },
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'processing', 'completed', 'cancelled'],
      default: 'new',
      index: true,
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('BulkOrder', bulkOrderSchema);
