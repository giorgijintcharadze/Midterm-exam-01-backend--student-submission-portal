import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import dbConnect from "./config/dbconnect.js";
import GroupeRoute from "./routes/groupRoute.js";
import SubmissionsRoute from "./routes/submissionRoutes.js";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 5000;

// middleWears
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credential: true,
  }),
);

app.use("/api/groups", GroupeRoute);
app.use("/api/submissions", SubmissionsRoute);

app.get("/api", (req, res) => {
  res.status(201).json({ message: "hello" });
});

dbConnect();
app.listen(5000, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
