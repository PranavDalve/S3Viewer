import { ListObjectsV2Command } from "@aws-sdk/client-s3";
import { s3 } from "./s3Client.js";
import dotenv from "dotenv";

dotenv.config();

// Recursively scan S3 bucket for folders containing JSON files
export async function scanS3ForGroups() {
  try {
    const bucket = process.env.AWS_S3_BUCKET;
    const prefix = process.env.AWS_S3_PREFIX || "";

    if (!bucket) throw new Error("Missing AWS_S3_BUCKET in .env");

    const command = new ListObjectsV2Command({
      Bucket: bucket,
      Prefix: prefix,
    });

    const response = await s3.send(command);
    if (!response.Contents) return [];

    const jsonKeys = response.Contents
      .filter((obj) => obj.Key.endsWith(".json"))
      .map((obj) => obj.Key);

    const groupNames = new Set();

    for (const key of jsonKeys) {
      const parts = key.split("/").filter(Boolean);
      if (parts.length >= 2) {
        // Take the last folder before the JSON file as group name
        const folderName = parts[parts.length - 2] || "unknown";
        groupNames.add(folderName);
      }
    }

    return Array.from(groupNames);
  } catch (error) {
    console.error("❌ Error scanning S3:", error);
    return [];
  }
}

// Fetch all JSON files for a given group
export async function getGroupData(groupName) {
  try {
    const bucket = process.env.AWS_S3_BUCKET;
    let prefix = process.env.AWS_S3_PREFIX || "";

    if (!prefix.endsWith("/")) prefix += "/";
    prefix += `${groupName}/`;

    const command = new ListObjectsV2Command({
      Bucket: bucket,
      Prefix: prefix,
    });

    const response = await s3.send(command);
    const jsonFiles = response.Contents?.filter((obj) =>
      obj.Key.endsWith(".json")
    );

    return jsonFiles?.map((obj) => obj.Key) || [];
  } catch (error) {
    console.error("❌ Error getting group data:", error);
    return [];
  }
}
