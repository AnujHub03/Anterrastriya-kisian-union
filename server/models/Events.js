import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    titleHi: { type: String, default: "" },
    titleEn: { type: String, required: true },
    date: { type: String, required: true },
    locationHi: { type: String, default: "" },
    locationEn: { type: String, required: true },
    type: {
      type: String,
      enum: ["Rally", "Meeting", "Workshop"],
      default: "Rally",
    },
    descHi: { type: String, default: "" },
    descEn: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);