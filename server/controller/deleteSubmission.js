import Submission from "../models/Submission.js";

const deleteSubmission = async (req, res) => {
  await Submission.findByIdAndDelete(req.params.id);

  res.status(200).json({ message: "Deleted" });
};

export default deleteSubmission;
