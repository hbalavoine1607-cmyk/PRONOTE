const express = require("express");
const {
  createHomework,
  getHomeworks,
  updateHomework,
  deleteHomework
} = require("../controllers/homework.controller");
const { authMiddleware, roleCheck } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.post("/", roleCheck(["teacher", "admin"]), createHomework);
router.get("/", getHomeworks);
router.put("/:id", roleCheck(["teacher", "admin"]), updateHomework);
router.delete("/:id", roleCheck(["teacher", "admin"]), deleteHomework);

module.exports = router;
