const router = require("express").Router();
const {getPostByTag} = require("../controller/tagController");

router.get("/:slug/posts", getPostByTag);
module.exports = router;