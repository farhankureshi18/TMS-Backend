const express = require('express');
const multer = require('multer');
const { register, login } = require("../Controller/AuthContl");
const {authMiddleware,authorizeRoles}= require("../Middleware/AuthMiddleware.js")

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.post("/register", upload.single("resume"), register);
router.post("/login", login);

//Protected Routes  
router.get("/studentPanel", authMiddleware, authorizeRoles("Student"), (req, res) => {
  res.json({ msg: "Welcome to Student Panel", user: req.user });
});

router.get("/tutorPanel", authMiddleware, authorizeRoles("Tutor"), (req, res) => {
  res.json({ msg: "Welcome to Tutor Panel", user: req.user });
});

module.exports = router;
