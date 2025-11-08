import React, { useEffect, useState } from "react";
import { fetchGroups, fetchGroupData } from "./api/fetchData";
import GroupButtons from "./components/GroupButtons";
import JsonViewer from "./components/JsonViewer";

export default function App() {
  const [groups, setGroups] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadGroups() {
      try {
        const groupList = await fetchGroups();
        setGroups(groupList);
      } catch (err) {
        console.error("❌ Error fetching groups:", err);
      }
    }
    loadGroups();
  }, []);
  const handleSelect = async (groupName) => {
    setLoading(true);
    setData([]);
    try {
      const results = await fetchGroupData(groupName); // now returns all files
      setData(results);
    } catch (err) {
      console.error("❌ Error fetching group data:", err);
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
