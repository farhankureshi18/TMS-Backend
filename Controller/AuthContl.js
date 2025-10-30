const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Models/AuthSchema");

//register api
const register = async (req, res) => {
  try {
    const {
      fullName, email, phoneNumber, password, role,
      schoolCollege, standard, result,
      subjects, experience, age,
      address
    } = req.body;

    // Checking user existence only by email
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      email,
      phoneNumber,
      password: hashedPassword,
      role,
      // Student
      schoolCollege: role === "Student" ? schoolCollege : undefined,
      standard: role === "Student" ? standard : undefined,
      result: role === "Student" ? result : undefined,
      // Tutor
      subjects: role === "Tutor" ? subjects?.split(",") : undefined,
      experience: role === "Tutor" ? experience : undefined,
      age: role === "Tutor" ? age : undefined,
      // Common
      address,
      resume: req.file ? req.file.path : null
    });

    await newUser.save();
    res.status(201).json({ msg: "Registration successful, waiting for admin approval" });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


// Login (only approved users)
const login = async (req, res) => {
   const { emailOrPhone, password, role } = req.body;

  try {
    const user = await User.findOne({   // Find user by email or phone
      role,
      $or: [{ email: emailOrPhone }, { phoneNumber: emailOrPhone }]   //or operator used in mongodb satisfy only one condition
    });

    if (!user) return res.status(404).json({ msg: "User not found" });

    // Check if user is approved
    if (user.status !== "approved") return res.status(403).json({ msg: `Your request is ${user.status}` });

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Incorrect password" });

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

     res.json({ token, user: { fullName: user.fullName, email: user.email, role: user.role, _id: user._id } });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = { register, login };
