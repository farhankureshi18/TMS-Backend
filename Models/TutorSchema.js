const mongoose = require("mongoose");

//Assignment uploads
const assignmentSchema = new mongoose.Schema(
  {
    batchName: { type: String, required: true },
    assignmentName: { type: String, required: true },
    desc: { type: String },
    file: { type: String, required: true }, // multer stores the file path
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Tutor ID
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assignment", assignmentSchema);
