const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },  // ✅ changed from emailOrPhone
  phoneNumber: { type: String, required: true },
  password: { type: String, required: true }, 
  role: { type: String, enum: ["Student", "Tutor"], required: true },

  // Student-specific fields
  schoolCollege: { type: String },
  standard: { type: String },
  result: { type: String },

  // Tutor-specific fields
  subjects: { type: [String] }, // ["Math", "Physics"]
  experience: { type: String },
  age: { type: Number },

  // Common fields
  address: { type: String },
  resume: { type: String }, // File path/URL
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
