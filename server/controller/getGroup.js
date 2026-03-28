import Groupe from "../models/Group.js";

const getGroup = async (req, res) => {
  try {
    const getGroup = await Groupe.find();

    if (!getGroup) {
      return res.status(404).json({ error: "no Group found" });
    }

    res.status(200).json({ getGroup });
  } catch (error) {
    res.status(500).json({ error: "server error" });
  }
};

export default getGroup;
