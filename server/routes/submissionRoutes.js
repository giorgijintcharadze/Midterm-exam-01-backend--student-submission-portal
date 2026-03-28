import express from "express";
import createSubmission, {
  getSubmissionsByGroup,
} from "../controller/SubmissionController .js";
import updatedSubmission from "../controller/updateSubmission.js";
import deleteSubmission from "../controller/deleteSubmission.js";

const SubmissionsRoute = express.Router();

SubmissionsRoute.post("/", createSubmission);
SubmissionsRoute.get("/:groupCode", getSubmissionsByGroup);
SubmissionsRoute.patch("/:id", updatedSubmission);
SubmissionsRoute.delete("/:id", deleteSubmission);

export default SubmissionsRoute;
