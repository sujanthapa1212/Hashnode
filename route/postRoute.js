const router = require("express").Router();
const { createPost,deletePost,myPosts, updatePost,getSinglePost,getPosts} = require("../controller/postController");
const { authMiddleware: protect } = require("../middleware/authMiddleware");    

router.post("/", protect, createPost); 
router.delete("/:postId", protect, deletePost);
router.get("/mine",protect, myPosts);
router.put("/:postId", protect, updatePost);
router.get("/:postId", getSinglePost);
router.get("/", getPosts);

module.exports = router;