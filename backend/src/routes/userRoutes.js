const express = require("express");
const { getUsers } = require("../controllers/userController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", auth, role("admin"), getUsers);

module.exports = router;
