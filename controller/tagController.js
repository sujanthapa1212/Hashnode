const ApiError = require("../utils/apiError");
const asyncHanlder = require("../utils/asyncHandler");
const {getTagsBySlugs} = require("../service/tagService");

exports.getPostByTag = asyncHanlder(async (req, res) => {
  const { tag } = req.params;

  const posts = await getTagsBySlugs(tag);

  if (!posts) {
    throw new ApiError(404, "no post found");
  }

  res.status(200).json(posts);
});
