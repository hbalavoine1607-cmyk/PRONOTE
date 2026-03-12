const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { connectDB } = require("./config/db");
require("dotenv").config();

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const classRoutes = require("./routes/class.routes");
const subjectRoutes = require("./routes/subject.routes");
const gradeRoutes = require("./routes/grade.routes");
const homeworkRoutes = require("./routes/homework.routes");
const messageRoutes = require("./routes/message.routes");
const attendanceRoutes = require("./routes/attendance.routes");
const timetableRoutes = require("./routes/timetable.routes");
const notificationRoutes = require("./routes/notification.routes");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/grades", gradeRoutes);
app.use("/api/homeworks", homeworkRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/timetable", timetableRoutes);
app.use("/api/notifications", notificationRoutes);

module.exports = app;
