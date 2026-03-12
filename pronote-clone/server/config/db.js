const mongoose = require("mongoose");
const uri = process.env.MONGO_URI || "mongodb://localhost/pronote";

function connectDB() {
  mongoose
    .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("MongoDB connecté"))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { connectDB };
