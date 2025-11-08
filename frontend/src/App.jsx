import React, { useState } from "react";
import { fetchGroupData } from "./api/fetchData";
import GroupButtons from "./components/GroupButtons";
import JsonViewer from "./components/JsonViewer";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Define groups (keep this in sync with backend s3Paths.js)
  const groups = [
    { name: "adPlacementQuality", label: "Ad Placement Quality", fileCount: 5 },
    { name: "brandOverview", label: "Brand Overview", fileCount: 5 },
    // add more groups here later
  ];

  const handleSelect = async (group) => {
    setLoading(true);
    setData(null);
    try {
      const results = await fetchGroupData(group.name, group.fileCount);
      setData(results);
    } catch (err) {
      console.error("❌ Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>📂 S3 JSON Viewer</h1>
      <GroupButtons groups={groups} onSelect={handleSelect} />
      {loading ? <p>Loading...</p> : <JsonViewer data={data} />}
    </div>
  );
}

export default App;
