import { fetchJSONFromS3 } from "../services/s3Service.js";
import { s3Files } from "../config/s3Paths.js";

export const getFileFromS3 = async (req, res) => {
  try {
    const { group, index } = req.params;

    if (!s3Files[group]) {
      return res.status(404).json({ success: false, message: "Group not found" });
    }

    const fileKey = s3Files[group][index];
    if (!fileKey) {
      return res.status(404).json({ success: false, message: "File not found in group" });
    }

    const data = await fetchJSONFromS3(fileKey);
    res.json({ success: true, file: fileKey, data });
  } catch (error) {
    console.error("❌ Error in controller:", error);
    res.status(500).json({ success: false, message: "Failed to fetch JSON", error: error.message });
  }
};
