const ApiError = require("../utils/apiError");
const User = require("../Models/userSchima");
const {hashPassword} = require("../utils/hashPassword");

exports.createUser = async ({ email, password}) => {
  if (await User.findOne({ email: email.toLowerCase() })) {
    throw new ApiError(401, "Email alredy registered");
  }

  const hash = await hashPassword(password);
  const name = email.split("@")[0];
  const user = await User.create({email, password: hash, name});
  return user;
};
