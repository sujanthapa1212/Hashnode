const ApiError = require("../utils/apiError");
const asyncHanlder = require("../utils/asyncHandler");
const {getTagsBySlugs} = require("../service/tagService");

exports.getPostByTag = asyncHanlder(async (req, res) => {
 const { slug } = req.params;

    const posts = await getTagsBySlugs({
        tagName: slug
    });

    res.status(200).json({
        success: true,
        data: posts
    });
});
