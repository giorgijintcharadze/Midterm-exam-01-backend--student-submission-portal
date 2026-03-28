import Submission from "../models/Submission.js";

const updatedSubmission = async (req, res) => {
  const updated = await Submission.findByIdAndUpdate(
    req.params.id,
    { isRead: true },
    { new: true },
  );
  return res.json(updated);
};

export default updatedSubmission;
