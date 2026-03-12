const express = require("express");
const { sendMessage, getMessages, markRead } = require("../controllers/message.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.post("/", sendMessage);
router.get("/", getMessages);
router.put("/:id/read", markRead);

module.exports = router;
