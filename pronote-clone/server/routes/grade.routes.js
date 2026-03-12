const express = require("express");
const {
  createGrade,
  getGrades,
  getGrade,
  updateGrade,
  deleteGrade
} = require("../controllers/grade.controller");
const { authMiddleware, roleCheck } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.post("/", roleCheck(["teacher", "admin"]), createGrade);
router.get("/", getGrades);
router.get("/:id", getGrade);
router.put("/:id", roleCheck(["teacher", "admin"]), updateGrade);
router.delete("/:id", roleCheck(["teacher", "admin"]), deleteGrade);

module.exports = router;
