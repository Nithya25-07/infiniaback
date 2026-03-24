const express = require("express");
const router = express.Router();

const CourseVideo = require("../models/CourseVideo");


/// upload video
router.post("/upload", async (req, res) => {

  const video = new CourseVideo({
    branch: req.body.branch,
    title: req.body.title,
    url: req.body.url,
    thumbnail: req.body.thumbnail
  });

  await video.save();

  res.json({ message: "Video uploaded successfully" });

});


/// get videos by branch
router.get("/branch/:branch", async (req, res) => {

  const videos = await CourseVideo.find({
    branch: req.params.branch
  });

  res.json(videos);

});


/// ✅ ADD THIS DELETE ROUTE
router.delete("/:id", async (req, res) => {
  try {

    const deleted = await CourseVideo.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Video not found" });
    }

    res.json({ message: "Video deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;