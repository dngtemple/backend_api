const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phoneNumber: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    country: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['new', 'contacted', 'offer_sent', 'closed'],
      default: 'new',
    },
    notes: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

customerSchema.index({ fullName: 'text', email: 'text', country: 'text' });

module.exports = mongoose.model('Customer', customerSchema);
