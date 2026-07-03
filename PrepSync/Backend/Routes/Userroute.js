const express = require("express");
const router = express.Router();
const { registerUser, login, getMe } = require("../Controllers/usercontroller");
const protected = require("../middleware/auth.js");


router.post("/auth/register",registerUser);
router.post("/auth/login",login)
router.post("/auth/me",protected,getMe);

module.exports = router;
