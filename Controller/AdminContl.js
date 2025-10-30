const Leaderboard = require("../Models/LeaderBoardSchema");
const Batch = require("../Models/BatchSchema")
const User = require("../Models/AuthSchema"); 
const Message = require("../Models/Message");



  // Create Card
  exports.createCard = async (req, res) => {
    try {
      const card = new Leaderboard(req.body);
      await card.save();
      res.status(201).json(card);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  // Get All Cards
  exports.getCards = async (req, res) => {
    try {
      const cards = await Leaderboard.find();
      res.json(cards);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  // Update Card
  exports.updateCard = async (req, res) => {
    try {
      const card = await Leaderboard.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(card);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  // Delete Card
  exports.deleteCard = async (req, res) => {
    try {
      await Leaderboard.findByIdAndDelete(req.params.id);
      res.json({ message: "Card deleted successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

//---------------------------create Batch featue
//Admin Create Batch APi
  exports.createBatch = async (req, res) => {
  try {
    const { batchName, tutorEmail, studentEmails, schedule, subject, description } = req.body;

    if (!batchName || !tutorEmail) {
      return res.status(400).json({ msg: "Batch name and tutor are required" });
    }

    const newBatch = new Batch({
      batchName,
      tutorEmail,
      studentEmails,
      schedule,
      subject,
      description
    });

    await newBatch.save();

    res.status(201).json({ msg: "Batch created successfully", batch: newBatch });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


// Get Tutor Batches by Email
exports.getBatch = async (req, res) => {
  try {
    const { email } = req.params;
    const batches = await Batch.find({
      $or: [
        { tutorEmail: email },              // check tutor email
        { studentEmails: { $in: [email] } } // check if email is in studentEmails array
      ]
    });
    if (batches.length === 0) {
      return res.status(404).json({ message: "No batches found for this email" });
    }
    res.json(batches);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

//--------------------dashBoard Stats
exports.getDashboardStats = async (req, res) => {
  try {
    // Count total students and tutors
    const totalStudents = await User.countDocuments({ role: "Student" });//count values inside Schema
    const totalTutors = await User.countDocuments({ role: "Tutor" });

    // Count total active batches
    const activeBatches = await Batch.countDocuments();

    // Pending tutor/student requests (status === "pending")
    const pendingRequests = await User.countDocuments({ status: "pending" });

    res.status(200).json({
      success: true,
      totalStudents,
      totalTutors,
      activeBatches,
      pendingRequests,
    });
  } catch (error) {
    console.error(" Dashboard Stats Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


//----------------Socket.io (message Feature)---------------------
// Fetch user by email
exports.getUser = async (req, res) => {
  const { email } = req.query;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// Send message (single user or all)
exports.sendMessage = async (req, res) => {
  const { fromEmail, toEmail, content, role } = req.body;

  try {
    if (!fromEmail || !content) return res.status(400).json({ msg: "Missing fields" });

    // Save message to DB
    const newMsg = new Message({ fromEmail, toEmail, content, role });
    await newMsg.save();

    res.json(newMsg);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// Fetch messages for admin
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
