const express = require('express');
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const socketIo = require("socket.io");
const http = require("http");


const connectDB = require("./dbconfig");
const Test = require('./Models/AuthSchema'); 

const authRoutes = require("./Routes/AuthRouter");
const adminRoutes = require("./Routes/AuthAdminRequest");
const adminLeaderBoard= require("./Routes/AdminRouter");
const tutorRouter=require("./Routes/TutorRouter");

const app = express();
app.use(express.json());
app.use(cors());
connectDB();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: "*" },
});

// Auth Login & Register + request + users(student + tutor) + getuserByEmail
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes)

//LearderBoard Card CRUD , Create Batch , Chat(socket.io)
app.use("/admin", adminLeaderBoard);

//Tutor Routes
app.use("/tutor",tutorRouter); //api endpoints
app.use("/uploads", express.static("uploads")); // static file server. When you upload a file using multer, the file gets stored on your server’s filesystem ( nside uploads/assignments/)


// Socket.IO
io.on("connection", (socket) => {
  console.log("New client connected:", socket.id);

  // Join room
  socket.on("join_room", (room) => {
    socket.join(room);
    console.log(`${socket.id} joined room: ${room}`);
  });

  // Send message
  socket.on("send_message", async (data) => {
    io.to(data.toEmail).emit("receive_message", data); // Send to recipient
    io.to("AdminTMS").emit("receive_message", data);   // Admin receives own messages

    // Optionally save in DB
    const Message = require("./Models/Message");
    const msg = new Message({
      fromEmail: data.fromEmail,
      toEmail: data.toEmail,
      role: data.role,
      content: data.content,
    });
    await msg.save();
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
