const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema(
  {
    title: String,
    body: String,
    status: {
      type: String,
      enum: ["draft", "published", "pending"],
      default: "draft",
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Content", contentSchema);
