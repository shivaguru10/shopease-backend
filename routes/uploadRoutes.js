const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

router.post(
  "/",
  protect,
  admin,
  upload.single("image"),
  (req, res) => {
    res.status(201).json({
      imageUrl: req.file.path,
    });
  }
);

module.exports = router;
