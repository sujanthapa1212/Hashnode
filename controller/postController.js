const asyncHandler = require("../utils/asyncHandler");
const {slugify} = require("../utils/createSlug");

exports.createPost = asyncHandler(async (req, res) => {
  const { title, content, status } = req.body;

  if (!title || !content || !status) {
    throw new ApiError(401, "title or content is missing");
  }

  const sulg = slugify(title);


  const newPost =  await createNewPost({title, });

  res.json(newPost);

});
