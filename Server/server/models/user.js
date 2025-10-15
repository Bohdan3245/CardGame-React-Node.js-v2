const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  friendList: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  friendRequest: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  avatarURL: { type: String },
});

module.exports = mongoose.model("User", UserSchema);
