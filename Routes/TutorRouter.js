const express = require("express");
const router = express.Router();
const multer = require("multer");
const {uploadAssignment,getAssignmentsByBatch}=require("../Controller/TutorContl")
const {getTutorBatches,getTutorStudents,getTutorClasses,getTutorAssignments} = require("../Controller/TutorContl");

//send Assignments
const storage = multer.diskStorage({        // Multer setup
  destination: (req, file, cb) => {
    cb(null, "uploads/assignments/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Tutor uploads assignment
router.post("/upload", upload.single("file"), uploadAssignment);

// Student fetches assignments of a batch
router.get("/:batchName", getAssignmentsByBatch);

//Tutor DashBoard Stats 
router.get("/batches/:email", getTutorBatches);
router.get("/students/:email", getTutorStudents);
router.get("/classes/:email", getTutorClasses);
router.get("/assignments/:email", getTutorAssignments);

module.exports = router;

