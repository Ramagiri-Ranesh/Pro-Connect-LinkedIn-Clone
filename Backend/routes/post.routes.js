const express = require("express");
const router = express.Router();
const postController = require("../controllers/post.controller");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

router.route("/").get(postController.activeCheck);

router.route("/post").post(upload.single("media"), postController.createPost);
router.route("/posts").get(postController.getAllPosts);
router.route("/delete_post").delete(postController.deletePost);
router.route("/comment_post").post(postController.commentPost);
router.route("/get_comments").get(postController.getCommentByPost);
router.route("/delete_comment").post(postController.deleteCommentOfUser);
router.route("/increment_likes").post(postController.incrementLikes);

module.exports = router;
