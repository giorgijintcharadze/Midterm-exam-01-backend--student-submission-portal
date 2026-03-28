import Groupe from "../models/Group.js";

const deleteGroup = async (req, res) => {
  await Groupe.findByIdAndDelete(req.params.id);

  res.json({ message: "group deleted" });
};

export default deleteGroup;
