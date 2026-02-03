const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  
  offerPrice: { type: Number },
  offerEndDate: { type: Date },
  
  stock: { type: Number, required: true, default: 0 },
  category: { type: String, required: true },
  
  images: [{ type: String }], // Array of image URLs
  videoUrl: { type: String },
  
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  
  isListed: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);