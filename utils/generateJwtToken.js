const jwt = require("jsonwebtoken");

if (!process.env.JWT_SECRET) throw new Error("jwt secret missing.");

exports.signJwtToken = (user) => {
  return jwt.sign(
    { sub: user._id.toString() , email: user.email, name: user.name },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "id",
    },
  );
};

exports.verifyJwtToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
