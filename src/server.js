require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = process.env.PORT;
const userRoutes = require("./routes/User.Route");
const teamsRoutes = require("./routes/Team.Routes");
const cors = require("cors");
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("dbconnected"))
  .catch((error) => console.log(error));

app.use("/", userRoutes);
app.use("/", teamsRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on PORT:${PORT}`);
});
