const express = require("express");
const {
  createContent,
  getContents,
  updateContent,
  deleteContent,
} = require("../controllers/contentController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", auth, getContents);
router.post("/", auth, role("admin", "editor"), createContent);
router.put("/:id", auth, role("admin", "editor"), updateContent);
router.delete("/:id", auth, role("admin"), deleteContent);

module.exports = router;
