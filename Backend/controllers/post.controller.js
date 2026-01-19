const { model } = require("mongoose");
const Comment = require("../models/comments.model");
const Post = require("../models/post.model");
const User = require("../models/user.model");

module.exports.activeCheck = async (req, res) => {
  return res.status(200).json({ message: "Running" });
};

// Crate a new post
module.exports.createPost = async (req, res) => {
  try {
    const { token } = req.body;
    const user = await User.findOne({ token: token });

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const post = new Post({
      userId: user._id,
      body: req.body.body,
      media: req.file != undefined ? req.file.filename : "",
      fileType: req.file != undefined ? req.file.mimetype.split("/")[1] : "",
    });

    await post.save();
    return res.status(200).json({ message: "post created" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get all the posts
module.exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate(
      "userId",
      "name username email profilePicture"
    );

    return res.json({ posts });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete Post
module.exports.deletePost = async (req, res) => {
  try {
    const { token, post_id } = req.body;
    const user = await User.findOne({ token: token }).select("_id");

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const post = await Post.findOne({ _id: post_id });

    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }

    if (post.userId.toString() !== user._id.toString()) {
      return res.status(401).json({ message: "unauthorized" });
    }

    await Post.deleteOne({ _id: post._id });
    return res.json({ message: "Post deleted" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports.commentPost = async (req, res) => {
  try {
    const { token, post_id, commentBody } = req.body;

    const user = await User.findOne({ token: token }).select("_id");

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const post = await Post.findOne({ _id: post_id });

    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }

    const comment = new Comment({
      userId: user._id,
      postId: post._id,
      body: commentBody,
    });

    await comment.save();
    return res.json({ message: "Comment added" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports.getCommentByPost = async (req, res) => {
  try {
    const { post_id } = req.query;

    const post = await Post.findOne({ _id: post_id });

    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }

    const comments = await Comment.find({ postId: post_id }).populate(
      "userId",
      "username name"
    );

    return res.json(comments.reverse());
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports.deleteCommentOfUser = async (req, res) => {
  try {
    const { token, comment_id } = req.body;

    const user = await User.findOne({ token: token }).select("_id");

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const comment = await Comment.findOne({ _id: comment_id });

    if (!comment) {
      return res.status(404).json({ message: "comment not found" });
    }

    if (comment.userId.toString() !== user._id.toString()) {
      return res.status(401).json({ message: "unauthorized" });
    }

    await Comment.deleteOne({ _id: comment_id });
    return res.json({ message: "Comment deleted" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports.incrementLikes = async (req, res) => {
  try {
    const { post_id } = req.body;
    const post = await Post.findOne({ _id: post_id });

    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }

    post.likes = post.likes + 1;
    await post.save();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
