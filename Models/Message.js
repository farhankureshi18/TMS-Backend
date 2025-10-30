const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  fromEmail: String,
  toEmail: String,      // single user or "All"
  role: String,         // recipient role or "All"
  content: String,
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Message", messageSchema);
