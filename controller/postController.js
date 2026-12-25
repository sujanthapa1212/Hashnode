const asyncHandler = require("../utils/asyncHandler");
const { slugify, slugifyTags } = require("../utils/createSlug");

const { createNewPost,getPublicPosts } = require("../service/postService");

const ApiError = require("../utils/apiError");

exports.createPost = asyncHandler(async (req, res) => {
  const { title, content, excerpt, tags, status } = req.body;

  if (!title || !content || !status) {
    throw new ApiError(400, "Title, content or status is missing");
  }

  const slug = slugify(title);
  const tagsArr = slugifyTags(tags);

  const post = await createNewPost({
    title,
    slug,
    excerpt,
    content,
    status,
    tags: tagsArr,
    author: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Post created successfully",
    data: post,
  });
});

exports.deletePost = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const userId = req.user._id;

  const deletedPost = await Post.findOneAndDelete({
    _id: postId,
    author: userId,
  });

  if (!deletedPost) {
    throw new ApiError(
      404,
      "Post not found or you are not authorized to delete this post",
    );
  }
  res.status(204).json({ message: "Post deleted successfully" });
});

exports.myPosts = asyncHandler(async (req, res) => {
  const posts = await fetchMyPosts(req.user._id);

  if (!posts || posts.length === 0) {
    throw new ApiError(404, "No posts found for this user");
  }
  res.status(200).json(posts);
});

exports.updatePost = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const { title, content, excerpt, status } = req.body;

  const updatedFields = {};

  if (title !== undefined) updatedFields.title = title;
  if (content !== undefined) updatedFields.content = content;
  if (excerpt !== undefined) updatedFields.excerpt = excerpt;
  if (status !== undefined) updatedFields.status = status;

  if (Object.keys(updatedFields).length === 0) {
    throw new ApiError(400, "No fields provided for update");
  }

  const updatedPost = await updateUserPost(
    { _id: postId, author: req.user._id },
    updatedFields,
  );

  if (!updatedPost) {
    throw new ApiError(
      404,
      "Post not found or you are not authorized to update this post",
    );
  }

  res.status(200).json({
    success: true,
    message: "Post updated successfully",
    data: updatedPost,
  });
});

exports.getSinglePost = asyncHandler(async (req, res) => {
  const { postId } = req.params;

  if (postId.length !== 24) {
    throw new ApiError(400, "Invalid postId id");
  }

  const post = await getPostById(postId);

  if (!post) {
    throw new ApiError(404, "Post not found");
  }
  res.status(200).json(post);
});


// fetch only published posts for public access
exports.getPosts = asyncHandler(async (req, res) => {

  const {search, tag} = req.query;
  console.log("Received query parameters:", { search, tag });

  const posts = await getPublicPosts({search: search?.trim() || "", tag: tag?.trim()});

  if (!posts || posts.length === 0) {
    throw new ApiError(404, "No posts found");
  }
  res.status(200).json(posts);

});
