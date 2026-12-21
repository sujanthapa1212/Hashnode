const asyncHandler = require("../utils/asyncHandler");
const authService = require("../service/authService");
const { hashPassword } = require("../utils/hashPassword");

exports.register = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const hash = await hashPassword(password);
  const name = email.split("@")[0];

  const result = await authService.createUser({
    email,
    password: hash,
    name,
  });

  res.status(201).json(result);
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const { user, token } = await authService.loginUser({ email, password });
  res.status(200).json({ user, token });
});

exports.me = asyncHandler(async (req, res) => {
  
  res.status(200).json({ user: req.user });


});
