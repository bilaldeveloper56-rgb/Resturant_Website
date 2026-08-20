const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  name: { type: String, default: "Demo Admin" },
  role: { type: String, default: "superadmin" }
}, { timestamps: true });

module.exports = mongoose.model('Admin', AdminSchema);
