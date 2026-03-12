const Grade = require("../models/Grade");

exports.createGrade = async (req, res) => {
  try {
    const grade = new Grade({ ...req.body, teacherId: req.user._id });
    await grade.save();
    res.status(201).json(grade);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getGrades = async (req, res) => {
  try {
    const filter = {};
    if (req.user.role === "student") filter.studentId = req.user._id;
    if (req.query.studentId) filter.studentId = req.query.studentId;
    if (req.query.subjectId) filter.subjectId = req.query.subjectId;

    const grades = await Grade.find(filter)
      .populate("studentId", "name")
      .populate("subjectId", "name")
      .populate("teacherId", "name");
    res.json(grades);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getGrade = async (req, res) => {
  try {
    const grade = await Grade.findById(req.params.id);
    if (!grade) return res.status(404).json({ message: "Note non trouvée" });
    res.json(grade);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.updateGrade = async (req, res) => {
  try {
    const grade = await Grade.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(grade);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.deleteGrade = async (req, res) => {
  try {
    await Grade.findByIdAndDelete(req.params.id);
    res.json({ message: "Note supprimée" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
