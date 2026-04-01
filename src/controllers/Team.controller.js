const Team = require("../models/Team.model");

const getTeams = async (req, res) => {
  try {
    const response = await Team.find();
    return res.status(200).json({ data: response });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong." });
  }
};

const addTeam = async (req, res) => {
  try {
    const response = await Team.create(req.body);
    console.log(response);
    return res
      .status(201)
      .json({ message: " Team successfully Created", data: response });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
module.exports = { getTeams, addTeam };
