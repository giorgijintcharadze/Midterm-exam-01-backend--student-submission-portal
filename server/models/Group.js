import mongoose from "mongoose";

const groupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    code: {
      type: String,
      required: true,
      unique: true,
    },
  },

  { timestamps: true },
);

const Groupe = mongoose.model("Groupe", groupSchema);

export default Groupe;
