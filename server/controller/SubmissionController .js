import Groupe from "../models/Group.js";
import Submission from "../models/Submission.js";

const createSubmission = async (req, res) => {
  try {
    const { fullname, githubUrl, groupCode } = req.body;

    if (!fullname || !githubUrl || !groupCode) {
      return res.status(400).json({
        error: "fullname, githubUrl and groupCode are required",
      });
    }

    const groupe = await Groupe.findOne({ code: groupCode });

    if (!groupe) {
      return res.status(404).json({ error: "Invalid group code" });
    }

    const submissions = await Submission.create({
      fullname,
      githubUrl,
      groupCode,
    });

    res
      .status(201)
      .json({ message: "submission successfully", data: submissions });
  } catch (error) {
    res.status(500).json({ error: "server error" });
  }
};

export const getSubmissionsByGroup = async (req, res) => {
  try {
    const { groupCode } = req.params;

    const submissions = await Submission.find({ groupCode }).sort({
      createdAt: -1,
    });

    if (!submissions.length) {
      return res.status(200).json([]);
    }

    res.status(200).json(submissions);
  } catch (error) {
    res.status(500).json({ error: "server error" });
  }
};

export default createSubmission;
