const { default: mongoose } = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb/connectionStringcopypaste",
    );
    console.log("mongo connected");
  } catch (error) {
    console.log("error hai");
  }
};

module.exports = connectDB;
