import mongoose from "mongoose";

const connectdb = async () => {
  await mongoose.connect("mongodb://localhost:27017/database");
  console.log("database is connect");
};

export default connectdb;
