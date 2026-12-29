const router = require("express").Router();
const {getPostByTag,getAllTagsPost} = require("../controller/tagController");

router.get("/:slug/posts", getPostByTag);
router.get("/", getAllTagsPost);

module.exports = router;