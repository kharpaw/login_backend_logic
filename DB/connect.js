import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectUser = async () => {
  try {
    console.log("ENV CHECK:", process.env.MONGO_URL);

    const conn = await mongoose.connect(`${process.env.MONGO_URL}`);

    console.log("Mongo connected:", conn.connection.host);
  } catch (error) {
    console.log("DB connection error:", error);
  }
};

export default connectUser;