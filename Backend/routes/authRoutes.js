const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Registration API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Protected user profile API
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: "User authenticated successfully!",
    user: req.user
  });
});

module.exports = router;