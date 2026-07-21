const express = require("express");

const router = express.Router();

const { signup, login, getUsers } = require("../controllers/userController");

// Signup Route
router.post("/signup", signup);

// Login Route
router.post("/login", login);

// Get Users Route
// Mounted by server.js at /api/users, making this GET /api/users.
router.get("/", getUsers);

module.exports = router;
