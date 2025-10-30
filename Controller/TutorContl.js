const Assignment = require("../Models/TutorSchema");
const multer = require("multer");
const User = require("../Models/AuthSchema");
const Batch = require("../Models/BatchSchema");

//--------------------------assignment feature
// Upload Assignment
exports.uploadAssignment = async (req, res) => {
  try {
    const { batchName, assignmentName, desc } = req.body;

    if (!req.file) {
      return res.status(400).json({ msg: "File is required" });
    }

    const newAssignment = new Assignment({
      batchName,
      assignmentName,
      desc,
      file: req.file.filename, // save only filename (you can also save req.file.path)
      uploadedBy: req.user ? req.user._id : null, // if using auth
    });

    await newAssignment.save();

    res.status(201).json({
      msg: "Assignment uploaded successfully",
      assignment: newAssignment,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ msg: "Server error" });
  }
};

// Get assignments of a batch
exports.getAssignmentsByBatch = async (req, res) => {
  try {
    const { batchName } = req.params;
    const assignments = await Assignment.find({ batchName });
    res.status(200).json(assignments);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ msg: "Server error" });
  }
};

//Tutor Dashoard Api
// 1. Get all batches for a tutor
exports.getTutorBatches = async (req, res) => {
  try {
    const { email } = req.params;
    const batches = await Batch.find({ tutorEmail: email });
    const totalBatches = batches.length;
    res.status(200).json({ totalBatches });  
  } catch (error) {
    res.status(500).json({ message: "Error fetching batches", error });
  }
};

// 2. Get total unique students across all tutor batches
exports.getTutorStudents = async (req, res) => {
  try {
    const { email } = req.params;
    const batches = await Batch.find({ tutorEmail: email });
    const allStudents = new Set();  //set for new values
    

    batches.forEach(batch => {
      batch.studentEmails.forEach(s => allStudents.add(s));
    });

    res.status(200).json({ totalStudents: allStudents.size });
  } catch (error) {
    res.status(500).json({ message: "Error fetching students", error });
  }
};

//3. Get total classes for this week (for demo purpose, static or random)
exports.getTutorClasses = async (req, res) => {
  try {
    // In a real app, you'd query classes from DB by week
    const totalClasses = Math.floor(Math.random() * 10) + 3; 
    res.status(200).json({ totalClasses });
  } catch (error) {
    res.status(500).json({ message: "Error fetching classes", error });
  }
};

// 4. Get total assignments given (for demo purpose)
exports.getTutorAssignments = async (req, res) => {
  try {
    // Example — If you later add Assignment model, query it using tutorEmail
    const totalAssignments = Math.floor(Math.random() * 8) + 1;
    res.status(200).json({ length: totalAssignments });
  } catch (error) {
    res.status(500).json({ message: "Error fetching assignments", error });
  }
};