const express = require("express");
const {
  getDiscussions,
  createDiscussion,
  likeDiscussion,
  addComment,
  updateDiscussion,
} = require("../controllers/discussionController");

const router = express.Router();

router.get("/", getDiscussions);
router.post("/", createDiscussion);
router.patch("/:id/like", likeDiscussion);
router.post("/:id/comment", addComment);
router.patch("/:id", updateDiscussion);

module.exports = router;
