import express from "express";
import { scanS3ForGroups } from "../utils/s3Scanner.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const groups = await scanS3ForGroups();
    console.log("✅ Groups found:", groups);
    res.json(groups);
  } catch (error) {
    console.error("❌ Error listing groups:", error);
    res.status(500).json({ error: "Failed to list groups" });
  }
});

export default router;
