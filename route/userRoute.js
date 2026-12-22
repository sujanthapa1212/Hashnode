const router = require("express").Router();
const { updateUserProfile } = require("../controller/userController");
const { authMiddleware: protect} = require("../middleware/authMiddleware");

router.put("/profile", protect, updateUserProfile);

module.exports = router;