const User = require("../models/User.Model");

const getUsers = async (req, res) => {
  try {
    const response = await User.find();
    return res.status(200).json({ data: response });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong." });
  }
};

const addUsers = async (req, res) => {
  try {
    const response = await User.create(req.body);
    console.log(response);
    return res
      .status(201)
      .json({ message: " User successfully Created", data: response });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
module.exports = { getUsers, addUsers };
