const jwt = require("jsonwebtoken");

if (!process.env.JWT_SECRET) throw new Error("jwt secret missing.");

exports.signJwtToken = (userId) => {
  return jwt.sign({ sub: userId.toString() }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "id",
  });
};

exports.verifyJwtToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
