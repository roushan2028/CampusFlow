const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      dbName: "campusflow",
    });
    console.log("MongoDB conncected");
  } catch (error) {
    console.log("MongoDB connection failed:");
    console.log(error);
    process.exit(1);

  }
};

module.exports = connectDB;
