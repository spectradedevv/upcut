const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    imgUrl: { type: String, required: true },
    balance: { type: Number, required: true },
  },
  {
    Timestamp: true,
  },
);

module.exports = mongoose.model("Team", UserSchema);
