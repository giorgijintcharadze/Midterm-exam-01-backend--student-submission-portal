import Groupe from "../models/Group.js";

const createGroup = async (req, res) => {
  try {
    const { name, code } = req.body;

    if (!name || !code) {
      return res.status(400).json({ error: "name  and code are required" });
    }

    const existingGroup = await Groupe.findOne({ code });

    if (existingGroup)
      return res.status(400).json({ error: "Group Password already exist" });

    const groupe = await Groupe.create({ name, code });
    res
      .status(201)
      .json({ message: "Group created successfully", data: groupe });
  } catch (error) {
    res.status(500).json({ error: "server error" });
  }
};

export default createGroup;
