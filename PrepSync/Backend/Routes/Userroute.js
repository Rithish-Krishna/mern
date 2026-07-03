const express = require("express");
const router = express.Router();
const { registerUser, login } = require("../Controllers/usercontroller");



router.post("/auth/register",registerUser);
router.post("/auth/login",login)

module.exports = router;
