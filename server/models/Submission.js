import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
    },
    githubUrl: {
      type: String,
      required: true,
    },
    groupCode: {
      type: String,
      required: true,
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;
