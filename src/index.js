import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import express from "express";
import dotenv from "dotenv";
import connectDb from "./db/index.js";

// Load environment variables from .env into process.env
dotenv.config();

const app = express();

connectDb();
/*
const ConnectDb = async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
  } catch (error) {
    console.error(error);
    throw Error("new error", error);
  }
};
*/
/*
(async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
    app.on("error", (error) => {
      console.log(error);
    });
    app.listen(process.env.PORT, () => {
      console.log(`App is running on localhost:${process.env.PORT}`);
    });
  } catch (error) {
    console.error(error);
    throw new Error("error", error);
  }
})();
*/
