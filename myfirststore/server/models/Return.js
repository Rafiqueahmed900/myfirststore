
const mongoose = require('mongoose');

const returnSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  productName: { type: String, required: true },
  
  reason: { 
    type: String, 
    required: true,
    enum: ['Damaged Product', 'Wrong Item Sent', 'Quality Not Good', 'Size Issue', 'Other']
  },
  
  condition: {
    type: String,
    enum: ['Good', 'Damaged', 'Opened', 'Other'],
    required: true
  },
  
  images: [{ type: String }], // Array of image URLs for proof
  
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected', 'Completed'],
    default: 'Pending'
  },
  
  refundAmount: { type: Number },
  adminNotes: { type: String },
  
}, { timestamps: true });

module.exports = mongoose.model('Return', returnSchema);
