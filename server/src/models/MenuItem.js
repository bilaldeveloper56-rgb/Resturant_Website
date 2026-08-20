const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  categoryId: { type: String },
  description: { type: String, default: "" },
  price: { type: String, default: "Price to be confirmed" },
  numericPrice: { type: Number, default: null },
  priceLabel: { type: String, default: "Demo Price / To be confirmed" },
  portion: { type: String, default: "" },
  image: { type: String, default: "" },
  isFeatured: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  badge: { type: String, default: "" },
  spicyLevel: { type: String, default: "Medium" },
  dietary: { type: String, default: "Halal" }
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', MenuItemSchema);
