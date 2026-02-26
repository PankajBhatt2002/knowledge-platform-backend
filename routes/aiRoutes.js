const express = require("express");
const router = express.Router();
const aiController = require("../controllers/aiController");
const verifyToken = require("../middleware/verifyToken");

router.post("/improve", verifyToken, aiController.improveContent);
router.post("/summary", verifyToken, aiController.generateSummary);

router.post("/suggest-tags", verifyToken, aiController.suggestTags);

module.exports = router;