const express = require("express");
const router = express.Router();
const StudentVideo = require("../models/StudentVideo");

/// Upload student video
router.post("/upload", async (req, res) => {
  try {
    const video = new StudentVideo(req.body);
    await video.save();
    res.json({ message: "Student video uploaded" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/// Get student videos
router.get("/branch/:branch", async (req, res) => {
  const videos = await StudentVideo.find({
    branch: req.params.branch
  }).sort({ createdAt: -1 });

  res.json(videos);
});
router.delete("/:id", async (req, res) => {
  await StudentVideo.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;