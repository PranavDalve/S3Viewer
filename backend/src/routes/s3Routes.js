import express from "express";
import { getFileFromS3 } from "../controllers/s3Controller.js";

const router = express.Router();

// Dynamic route
router.get("/:group/:index", getFileFromS3);

export default router;