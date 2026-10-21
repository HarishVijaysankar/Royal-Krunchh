const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    enquiryType: {
      type: String,
      required: [true, 'Enquiry type is required'],
      enum: {
        values: [
          'Product Enquiry',
          'Wholesale Enquiry',
          'Custom Size',
          'Sample Request',
          'General Enquiry',
        ],
        message: '{VALUE} is not a valid enquiry type',
      },
      default: 'General Enquiry',
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['new', 'read', 'replied', 'archived'],
      default: 'new',
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Contact', contactSchema);
