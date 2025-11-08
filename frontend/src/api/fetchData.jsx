const API_BASE = "http://localhost:4000/api/s3";

export async function fetchGroupData(group, fileCount) {
  const results = [];

  for (let i = 0; i < fileCount; i++) {
    const res = await fetch(`${API_BASE}/${group}/${i}`);
    if (!res.ok) throw new Error(`Failed to fetch file ${i} for ${group}`);
    const data = await res.json();
    results.push(data);
  }

  return results;
}
