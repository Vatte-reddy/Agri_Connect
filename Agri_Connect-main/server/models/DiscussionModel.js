const mongoose = require("mongoose");

const discussionSchema = new mongoose.Schema(
  {
    author: {
      type: String,
      required: true,
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // optionally can be null if we don't strict link
    },
    avatar: {
      type: String,
      default: "A",
    },
    role: {
      type: String,
      default: "Farmer",
    },
    location: {
      type: String,
      default: "Unknown",
    },
    title: {
      type: String,
      required: true,
    },
    preview: {
      type: String,
      required: true,
    },
    tags: [
      {
        type: String,
      },
    ],
    likes: {
      type: Number,
      default: 0,
    },
    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: {
      type: Number,
      default: 0,
    },
    commentsList: [
      {
        text: { type: String, required: true },
        author: { type: String, required: true },
        authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    trending: {
      type: Boolean,
      default: false,
    },
    aiResponse: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Discussion", discussionSchema);
