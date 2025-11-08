import express from "express";
import { getFilesFromGroup } from "../controllers/s3Controller.js";

const router = express.Router();

// return all files in a group
router.get("/:group", getFilesFromGroup);

export default router;
