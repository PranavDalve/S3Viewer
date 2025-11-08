import React from "react";

const GroupButtons = ({ groups, onSelect }) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      {groups.map((group) => (
        <button
          key={group.name}
          onClick={() => onSelect(group)}
          style={{
            margin: "0.5rem",
            padding: "0.6rem 1rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
          }}
        >
          {group.label}
        </button>
      ))}
    </div>
  );
};

export default GroupButtons;
