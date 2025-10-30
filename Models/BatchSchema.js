const mongoose = require("mongoose");

//BatchSchema
const batchSchema = new mongoose.Schema({
  batchName: { type: String, required: true },
  tutorEmail: { type: String, required: true },
  studentEmails: [{ type: String }],
  schedule: { type: String },
  subject: { type: String },
  description: { type: String }
}, { timestamps: true });

  
module.exports = mongoose.model("Batch", batchSchema);
