const express = require("express");
const multer = require("multer");
const router = express.Router();
const adminCtrl = require("../Controller/AdminContl");  //get api of same Contl
const {createBatch,getBatch,getDashboardStats}=require("../Controller/AdminContl")


// CRUD APIs
router.post("/cards", adminCtrl.createCard);
router.get("/cards", adminCtrl.getCards);
router.put("/cards/:id", adminCtrl.updateCard);
router.delete("/cards/:id", adminCtrl.deleteCard);

//create Batch
router.post("/batch", createBatch);
router.get("/batches/:email",getBatch);

//Home Page data
router.get("/dashBoardStat",getDashboardStats);

//Socket.io (message api)
router.get("/user", adminCtrl.getUser);
router.post("/message", adminCtrl.sendMessage);
router.get("/messages", adminCtrl.getMessages);


module.exports = router;
