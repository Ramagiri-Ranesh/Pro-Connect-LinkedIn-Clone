const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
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

router
  .route("/update_profile_picture")
  .post(upload.single("profile_picture"), userController.uploadProfilePicture);

router.route("/register").post(userController.register);
router.route("/login").post(userController.login);
router.route("/user_update").post(userController.updateUserProfile);
router.route("/get_user_and_profile").get(userController.getUserAndProfile);
router.route("/update_profile_data").post(userController.updateProfileData);
router.route("/user/get_all_users").get(userController.getAllUserProfile);
router.route("/user/download_resume").get(userController.downloadProfile);
router
  .route("/user/get_profile_based_on_username")
  .get(userController.getUserProfileAndUserBasedOnUsername);
router
  .route("/user/send_connection_request")
  .post(userController.sendConnectionRequest);
router
  .route("/user/get_connection_request")
  .get(userController.getMyConnectionRequest);
router
  .route("/user/user_connection_request")
  .get(userController.whatAreMyConnections);
router
  .route("/user/accept_connection_request")
  .post(userController.acceptConnectionRequest);

module.exports = router;
