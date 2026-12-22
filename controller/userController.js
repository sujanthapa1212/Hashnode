const asyncHandler = require("../utils/asyncHandler");
const User = require("../Models/userSchema");

const ALLOWED_UPDATE_FIELDS = ["name", "bio"];

exports.updateUserProfile = asyncHandler(async (req, res) => {
  const updateFields = {};

  for (const field of ALLOWED_UPDATE_FIELDS) {
    if (req.body?.[field] !== undefined) {
      updateFields[field] = req.body[field];
    }
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: updateFields },
    { new: true, runValidators: true },
  ).select("-password");

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  res.json(user);
});