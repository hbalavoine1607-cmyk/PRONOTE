const Homework = require("../models/Homework");

exports.createHomework = async (req, res) => {
  try {
    const homework = new Homework({ ...req.body, teacherId: req.user._id });
    await homework.save();
    res.status(201).json(homework);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getHomeworks = async (req, res) => {
  try {
    const filter = {};
    if (req.user.role === "student") filter.classId = req.user.classId;
    if (req.query.classId) filter.classId = req.query.classId;
    if (req.query.subjectId) filter.subjectId = req.query.subjectId;

    const homeworks = await Homework.find(filter)
      .populate("subjectId", "name")
      .populate("teacherId", "name");
    res.json(homeworks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.updateHomework = async (req, res) => {
  try {
    const homework = await Homework.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(homework);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.deleteHomework = async (req, res) => {
  try {
    await Homework.findByIdAndDelete(req.params.id);
    res.json({ message: "Devoir supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
