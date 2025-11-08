import express from "express";
import s3Routes from "./src/routes/s3Routes.js";
import cors from 'cors'

const app = express();
const PORT = 4000;

app.use(cors());
// Middleware
app.use(express.json());

// ✅ Root route for testing
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// ✅ Mount routes
app.use("/api/s3", s3Routes);

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log("✅ Routes registered: /api/s3/:group/:index");
});
