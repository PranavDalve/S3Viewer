import { getGroupData } from "../utils/s3Scanner.js";
import { fetchJSONFromS3 } from "../services/s3Service.js"; // correct import


export const getFilesFromGroup = async (req, res) => {
  try {
    const { group } = req.params;

    // get all JSON keys in the group folder
    const files = await getGroupData(group);
    if (!files.length) {
      return res.status(404).json({ success: false, message: "No JSON files found in this group" });
    }

    // fetch content of each file
    const results = [];
    for (const key of files) {
      const content = await fetchJSONFromS3(key);
      results.push({ file: key, data: content });
    }

    res.json({ success: true, group, files: results });
  } catch (err) {
    console.error("❌ Error fetching group files:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
