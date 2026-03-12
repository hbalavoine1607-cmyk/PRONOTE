const mongoose = require("mongoose");

const homeworkSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dueDate: { type: Date, required: true },
  files: [String],
  completed: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Homework", homeworkSchema);
