// fetchData.jsx
export async function fetchGroups() {
  const res = await fetch("http://localhost:4000/api/groups");
  if (!res.ok) throw new Error("Failed to fetch groups");
  return res.json();
}

// Fetch all JSON files for a group
export async function fetchGroupData(groupName) {
  const res = await fetch(`http://localhost:4000/api/s3/${groupName}`);
  if (!res.ok) throw new Error("Failed to fetch group data");
  const json = await res.json();
  return json.files; // returns array of { file, data }
}

