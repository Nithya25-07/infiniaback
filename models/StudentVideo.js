const mongoose = require("mongoose");

const studentVideoSchema = new mongoose.Schema({
  branch: String,
  title: String,
  url: String,
  thumbnail: String,
  review: String,   // ⭐ NEW FIELD
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("StudentVideo", studentVideoSchema);