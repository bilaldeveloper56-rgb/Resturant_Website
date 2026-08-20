const mongoose = require('mongoose');

const EnquiryItemSchema = new mongoose.Schema({
  itemId: { type: String },
  name: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  price: { type: String, default: "Price to be confirmed" }
});

const EnquirySchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  preferredContact: { 
    type: String, 
    enum: ['Phone', 'WhatsApp', 'Email'], 
    default: 'WhatsApp' 
  },
  message: { type: String, default: "" },
  items: [EnquiryItemSchema],
  status: { 
    type: String, 
    enum: ['New', 'Contacted', 'Preparing', 'Completed', 'Closed'], 
    default: 'New' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Enquiry', EnquirySchema);
