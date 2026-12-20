const asyncHandler = require("../utils/asyncHandler");
const authService = require("../service/authService");

exports.register = asyncHandler(async (req, res) => {
  const { email, password, username, bio } = req.body;
  const result = await authService.createUser({
    email,
    password,
    username,
    bio,
  });

  res.status(201).json(result);
});


