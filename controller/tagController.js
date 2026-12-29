const ApiError = require("../utils/apiError");
const asyncHanlder = require("../utils/asyncHandler");
const {getTagsBySlugs,getAllTags} = require("../service/tagService");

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


exports.getAllTagsPost = async (req, res) => {
    try {
        const result = await getAllTags();

        return res.status(200).json({
            success: true,
            results: result.length,
            data: result
        });

    } catch (error) {
        console.error("Get All Tags Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch tags",
            error: error.message
        });
    }
};