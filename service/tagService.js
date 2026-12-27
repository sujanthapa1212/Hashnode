const asyncHandler = require("../utils/asyncHandler");
const Tag = require("../Models/tagSchema");
const Post = require("../Models/postSchema");

exports.createNewTag = asyncHandler(async ({ tagName }) => {
  const tagIds = [];
  console.log("Received tagName:", tagName);

  for (const name of tagName) {
    const normalizedName = name.trim().toLowerCase();

    const slug = normalizedName.replace(/\s+/g, "-");

    let tag = await Tag.findOne({ slug });

    if (!tag) {
      tag = await Tag.create({
        name: normalizedName,
        slug,
      });
    }

    tagIds.push(tag._id);
  }

  return tagIds;
});

exports.getTagsBySlugs = asyncHandler(async ({ tagName }) => {
    console.log("Tag name:", tagName);

    const tag = await Tag.findOne({ slug: tagName });

    if (!tag) {
        return [];
    }

    return await Post.find({
        status: "published",
        tags: tag._id
    })
        .populate("author", "name _id")
        .populate("tags", "name slug")
        .sort({ createdAt: -1 })
        .lean();
});