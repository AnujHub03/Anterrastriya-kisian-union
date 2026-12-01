
import mongoose from "mongoose";
// import AutoIncrementFactory from "mongoose-sequence";

// const AutoIncrement = AutoIncrementFactory(mongoose);

const leaderSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      unique: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    tier: {
      type: String,
      required: true,
      enum: [
        "InternationalHead",
        "BoardMember",
        "NationalMember",
        "StateMember",
        "InternationalMember",
        "DistrictMember",
        "CityMember",
      ],
    },

    region: { type: String, default: "" },
    designation: { type: String, required: true, trim: true },
    avatar: { type: String, default: "" },
    publicId: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    joinedDate: { type: String, default: "" },
    responsibilities: { type: [String], default: [] },
  },
  { timestamps: true }
);

//leaderSchema.plugin(AutoIncrement, { inc_field: "id" });

const Leader = mongoose.model("Leader", leaderSchema);

export default Leader;
