const ApiError = require("../utils/apiError");
const User = require("../Models/userSchema");
const {comparePassword} = require("../utils/hashPassword");
const {signJwtToken} = require("../utils/generateJwtToken");
 
exports.createUser = async ({ email, password, name}) => {
  if (await User.findOne({ email: email.toLowerCase() })) {
    throw new ApiError(401, "Email alredy registered");
  }
  const user = await User.create({email, password, name});
  return {user, token: signJwtToken(user._id)};
};



exports.loginUser = async ({email, password}) => {

  const user = await User.findOne({email: email.trim().toLowerCase()});
  const isMatch = user && (await comparePassword(password, user.password));
  if(!isMatch) throw new ApiError(401, "Invalid credentials");
  return {user, token: signJwtToken(user._id)};
}