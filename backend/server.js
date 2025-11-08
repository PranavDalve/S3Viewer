import express from "express";
import cors from "cors";
import s3Routes from "./src/routes/s3Routes.js";
import groupsRoutes from "./src/routes/groups.js";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Register routes
app.use("/api/s3", s3Routes);
app.use("/api/groups", groupsRoutes);

app.get("/", (req, res) => res.send("Server running 🚀"));

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log("✅ Routes registered: /api/s3 and /api/groups");
});
