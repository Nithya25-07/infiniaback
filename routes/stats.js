const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Video = require("../models/Video");
const Post = require("../models/Post");

router.get("/stats", async (req, res) => {
  try {
    const students = await User.countDocuments();
    const videos = await Video.countDocuments();

    const trending = 1;

    res.json({
      students,
      videos,
      trending
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;