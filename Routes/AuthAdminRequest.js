const express = require('express');
const { getPendingUsers, updateUserStatus, getUsers ,getUserByEmail} = require("../Controller/AuthAdminReq");

const router = express.Router();

router.get("/pending", getPendingUsers);
router.patch("/update-status/:id", updateUserStatus);
router.get("/AllUsers",getUsers);
router.get("/user", getUserByEmail);

module.exports = router;
