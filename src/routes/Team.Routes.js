const express = require("express");
const router = express.Router();
const { getTeams, addTeam } = require("../controllers/Team.controller");

router.get("/teams", getTeams);
router.post("/addteam", addTeam);
module.exports = router;
