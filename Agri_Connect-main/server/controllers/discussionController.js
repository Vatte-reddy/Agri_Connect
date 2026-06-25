const Discussion = require("../models/DiscussionModel");

exports.getDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find().sort({ createdAt: -1 });
    res.status(200).json(discussions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createDiscussion = async (req, res) => {
  try {
    const newDiscussion = new Discussion(req.body);
    const savedDiscussion = await newDiscussion.save();
    res.status(201).json(savedDiscussion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateDiscussion = async (req, res) => {
  try {
    const updatedDiscussion = await Discussion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    res.status(200).json(updatedDiscussion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.likeDiscussion = async (req, res) => {
  try {
    const userId = req.body.userId; // optionally pass userId
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion)
      return res.status(404).json({ message: "Discussion not found" });

    let hasLiked = false;
    if (userId) {
      if (discussion.likedBy.includes(userId)) {
        discussion.likedBy.pull(userId);
        discussion.likes -= 1;
      } else {
        discussion.likedBy.push(userId);
        discussion.likes += 1;
        hasLiked = true;
      }
    } else {
      // Toggle if no user ID provided (basic implementation for anonymous/mock users)
      const isLiked = req.body.hasLiked;
      if (isLiked) {
        discussion.likes -= 1;
        hasLiked = false;
      } else {
        discussion.likes += 1;
        hasLiked = true;
      }
    }

    const updatedDiscussion = await discussion.save();
    res.status(200).json({ ...updatedDiscussion.toObject(), hasLiked });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion)
      return res.status(404).json({ message: "Discussion not found" });

    const newComment = {
      text: req.body.text,
      author: req.body.author || "User",
      authorId: req.body.authorId || null,
    };

    discussion.commentsList.push(newComment);
    discussion.comments += 1;

    const updatedDiscussion = await discussion.save();
    res.status(200).json(updatedDiscussion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
