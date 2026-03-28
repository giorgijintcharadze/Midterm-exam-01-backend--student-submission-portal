import express from "express";
import createGroup from "../controller/createGroup.js";
import getGroup from "../controller/getGroup.js";
import deleteGroup from "../controller/deletegroup.js";

const GroupeRoute = express.Router();

GroupeRoute.post("/", createGroup);
GroupeRoute.get("/", getGroup);
GroupeRoute.delete("/:id", deleteGroup);

export default GroupeRoute;
