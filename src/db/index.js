import dotenv from "dotenv";
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
dotenv.config();
const connectDb = async () => {
  try {
    const connectionRes = await mongoose.connect(
      `${process.env.MONGO_URI}/${DB_NAME}`
    );
    console.log(`Database Connected: ${connectionRes.connection.host}`);
  } catch (error) {
    console.error("error", error);
    process.exit(1);
  }
};
export default connectDb;
