const ApiError = require("../utils/apiError");
const User = require("../Models/userSchema");
const asyncHandler = require("../utils/asyncHandler");
const { verifyJwtToken } = require("../utils/generateJwtToken");

exports.authMiddleware = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  console.log(authHeader);

  if (!authHeader?.startsWith("Bearer ")) {
    throw new ApiError(401, "Authentication required");
  }

  const token = authHeader.split(" ")[1];

  let payload;

  try {
    payload = verifyJwtToken(token);
  } catch (error) {
    throw new ApiError(401, "Invalid or expired token");
  }

  const user = await User.findById(payload.sub).select("-password -bio");

  if (!user) {
    throw new ApiError(401, "user does not exist");
  }

  req.user = user;

  next();
});
