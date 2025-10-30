const User = require("../Models/AuthSchema");

// Get all pending users
const getPendingUsers = async (req, res) => {
  try {
    const users = await User.find({ status: "pending" });
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// Approve/Reject user
const updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body; // approved / rejected
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json({ msg: `User ${status} successfully`, user });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

//api to fetch data of all users
const getUsers =async(req,res)=>{
   try {
    // fetch all users, except password
    const users = await User.find({}, "-password");
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error.message);
    res.status(500).json({ error: "Failed to fetch users" });
  }
}

const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ message: "Email query is required" });
    }

    const user = await User.findOne({ email }, "-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
module.exports = { getPendingUsers, updateUserStatus,getUsers,getUserByEmail };
