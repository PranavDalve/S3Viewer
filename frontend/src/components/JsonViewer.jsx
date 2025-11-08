import React from "react";

const JsonViewer = ({ data }) => {
  if (!data) return null;

  return (
    <div style={{ textAlign: "left", marginTop: "1rem" }}>
      {data.map((item, idx) => (
        <div
          key={idx}
          style={{
            backgroundColor: "#f5f5f5",
            padding: "1rem",
            marginBottom: "1rem",
            borderRadius: "8px",
            border: "1px solid #ddd",
          }}
        >
          <h3>File {idx + 1}</h3>
          <pre>{JSON.stringify(item.data, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
};

export default JsonViewer;
