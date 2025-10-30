const mongoose = require("mongoose");

//LeaderBoard Card 
const adminSchema = new mongoose.Schema({
  photo: { type: String },
  name: { type: String, required: true },
  std: { type: String, required: true },
  school: { type: String, required: true },
  result: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Leaderboard", adminSchema);
