const express = require("express");
const router = express.Router();

const { getDashboardStats } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Admin dashboard
router.get("/dashboard", protect, admin, getDashboardStats);

module.exports = router;
