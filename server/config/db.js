import mongoose from "mongoose";
import Leader from "../models/Leader.js";
import Counter from "../models/Counter.js";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
    

    const lastLeader = await Leader.findOne().sort({ id: -1 });

await Counter.findByIdAndUpdate(
  "leaderId",
  {
    $set: {
      sequence_value: lastLeader?.id ?? 0,
    },
  },
  { upsert: true, new: true }
);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;