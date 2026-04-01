const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    imgUrl: { type: String, required: true },
    position: { type: String, required: true },
    socials: { type: Array },
  },
  {
    Timestamp: true,
  },
);

module.exports = mongoose.model("User", UserSchema);
