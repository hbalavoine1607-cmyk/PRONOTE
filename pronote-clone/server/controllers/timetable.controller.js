const TimetableItem = require("../models/TimetableItem");

exports.createTimetableItem = async (req, res) => {
  try {
    const item = new TimetableItem({ ...req.body, teacherId: req.user._id });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getTimetable = async (req, res) => {
  try {
    const filter = {};
    if (req.query.classId) filter.classId = req.query.classId;
    if (req.user.role === "student") filter.classId = req.user.classId;

    const timetable = await TimetableItem.find(filter)
      .populate("subjectId", "name")
      .populate("teacherId", "name")
      .sort({ day: 1, startTime: 1 });

    res.json(timetable);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.updateTimetableItem = async (req, res) => {
  try {
    const item = await TimetableItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.deleteTimetableItem = async (req, res) => {
  try {
    await TimetableItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Élément emploi du temps supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
