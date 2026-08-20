const mongoose = require('mongoose');

const RestaurantSettingsSchema = new mongoose.Schema({
  restaurantName: { type: String, required: true, default: "Nisar Charsi Tikka" },
  subtitle: { type: String, default: "Restaurant & BBQ" },
  tagline: { type: String, default: "Traditional Pakistani BBQ & Dining" },
  heroHeadline: { type: String, default: "Traditional Pakistani BBQ & Dining" },
  heroDescription: { type: String, default: "Experience authentic coal-fired tikkas, rich cast-iron karahis, and heritage Peshawari flavours." },
  phone: { type: String, default: "Contact number to be confirmed" },
  whatsapp: { type: String, default: "Contact number to be confirmed" },
  email: { type: String, default: "contact.demo@nisarcharsi.demo" },
  address: { type: String, default: "Namak Mandi, Peshawar" },
  city: { type: String, default: "Peshawar, KP" },
  exactLocationNote: { type: String, default: "Exact location information to be confirmed." },
  openingHours: { type: String, default: "Opening hours to be confirmed with the business" },
  disclaimer: { 
    type: String, 
    default: "Concept Demo — Not the Official Nisar Charsi Tikka Website. Demo content — restaurant information, prices, contact details and availability should be confirmed with the business." 
  },
  logoUrl: { type: String, default: "" },
  heroImage: { type: String, default: "" },
  socialLinks: {
    facebook: { type: String, default: "" },
    instagram: { type: String, default: "" },
    youtube: { type: String, default: "" },
    tiktok: { type: String, default: "" }
  },
  accentColor: { type: String, default: "#f59e0b" },
  currencySymbol: { type: String, default: "Rs." },
  isDemoMode: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('RestaurantSettings', RestaurantSettingsSchema);
