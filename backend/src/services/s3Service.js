import { GetObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../utils/s3Client.js";

const streamToString = (stream) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    stream.on("data", (chunk) => chunks.push(chunk));
    stream.on("error", reject);
    stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf-8")));
  });

export async function fetchJSONFromS3(fileKey) {
  try {
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: fileKey,
    });

    const response = await s3.send(command);
    const bodyContents = await streamToString(response.Body);
    return JSON.parse(bodyContents);
  } catch (err) {
    console.error("❌ Error fetching JSON from S3:", err);
    throw err;
  }
}
