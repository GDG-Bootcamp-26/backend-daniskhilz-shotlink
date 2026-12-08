const mongoose = require("mongoose");
const MongoDB_URI = process.env.MongoDB_URI;

const connectDB = async () => {
  try {
    await mongoose.connect(MongoDB_URI);
    console.log("Mongoose Connected Successfully");
  } catch (error) {
    console.error("Mongoose connection failed", error);
    process.exit(1);
  }
};
module.exports = connectDB;
