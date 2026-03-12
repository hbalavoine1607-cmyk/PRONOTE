const express = require("express");
const {
  getSubjects,
  createSubject,
  updateSubject,
  deleteSubject
} = require("../controllers/subject.controller");
const { authMiddleware, roleCheck } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.get("/", getSubjects);
router.post("/", roleCheck(["admin", "teacher"]), createSubject);
router.put("/:id", roleCheck(["admin", "teacher"]), updateSubject);
router.delete("/:id", roleCheck(["admin", "teacher"]), deleteSubject);

module.exports = router;
