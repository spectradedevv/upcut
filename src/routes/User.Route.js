const express = require("express");
const router = express.Router();
const { getUsers, addUsers } = require("../controllers/User.controllers");

router.get("/users", getUsers);
router.post("/adduser", addUsers);
module.exports = router;
