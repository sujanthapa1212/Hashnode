const asyncHandler = require("../utils/asyncHandler");
const Post = require("../Models/postSchema");  
const Tag = require("../Models/tagSchema");

const {createNewTag} = require("../service/tagService");

exports.createNewPost = asyncHandler(
  async (postData) => {
    const { tags, ...postFields } = postData;

    const newTag  = await createNewTag({ tagName: tags });


    const newPost = await Post.create({
      ...postFields,
      tags: newTag,
    });

    if (!newPost) {
      throw new ApiError(500, "Failed to create post");
    }

    return newPost;
  },
);

exports.deletePost = asyncHandler(async (postId, userId) => {
  const deletedPost = await Post.findOneAndDelete({
    _id: postId,
    author: userId,
  });

  return deletedPost;
});

exports.fetchMyPosts = asyncHandler(async (userId) => {
  const posts = await Post.find({ author: userId }).sort({ createdAt: -1 });
  if (!posts || posts.length === 0) {
    throw new ApiError(404, "No posts found for this user");
  }
  return posts;
});

exports.updateUserPost = async (filter, updatedFields) => {
  const updatedPost = await Post.findOneAndUpdate(
    filter,
    { $set: updatedFields },
    {
      new: true,
      runValidators: true,
    },
  );

  return updatedPost;
};

exports.getPostById = asyncHandler(async (postId) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new ApiError(404, "Post not found");
  }
  return post;
});




exports.getPublicPosts = async ({ search, tag }) => {
  const filter = { status: "published" };

  if (search) filter.$text = { $search: search };

  if (tag) {
    const tagSlugs = tag.split(",").map((t) => t.trim().toLowerCase());
    const tagDocs = await Tag.find({ slug: { $in: tagSlugs } }).select("_id");
    filter.tags = { $in: tagDocs.map((t) => t._id) };
  }

  // const projection = search ? { score: { $meta: "textScore" } } : {}; console.log(projection);
  console.log("Filter for fetching public posts:", filter);             

  return Post.find(filter)
    .populate("author", "name bio")
    .populate("tags", "name slug")
    .sort(search ? { score: { $meta: "textScore" } } : { createdAt: -1 })
    .lean();
};