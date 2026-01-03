const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Protected user route
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "User profile accessed successfully ✅",
    user: req.user,
  });
});

// Admin-only route
router.get("/admin", protect, admin, (req, res) => {
  res.json({
    message: "Welcome Admin 👑",
  });
});

module.exports = router;
