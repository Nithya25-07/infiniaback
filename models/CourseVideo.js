// models/courseVideo.js
const mongoose = require("mongoose");

const CourseVideoSchema = new mongoose.Schema({
  branch: String,
  title: String,
  url: String,
  thumbnail: String
});

module.exports = mongoose.model("CourseVideo", CourseVideoSchema);