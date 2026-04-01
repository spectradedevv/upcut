const mongoose = require("mongoose");
require("dotenv").config();
const connectionString = process.env.MONGO_URI;

const dbCOnn = async () => {
  console.log(connectionString);
  try {
    const conn = await mongoose.connect(connectionString);
    console.log("Database Connection Successful");
  } catch (error) {
    console.log(error);
  }
};

module.exports = dbCOnn;
