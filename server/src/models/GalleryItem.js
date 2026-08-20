const mongoose = require('mongoose');

const GalleryItemSchema = new mongoose.Schema({
  title: { type: String, default: "" },
  category: { type: String, default: "Food" },
  imageUrl: { type: String, required: true },
  caption: { type: String, default: "" },
  displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('GalleryItem', GalleryItemSchema);
