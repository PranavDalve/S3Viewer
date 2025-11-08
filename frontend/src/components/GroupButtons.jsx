export default function GroupButtons({ groups, onSelect }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      {groups.map((group, idx) => (
        <button
          key={group || idx} // fallback in case group is null
          onClick={() => onSelect(group)}
          style={{
            margin: "0.5rem",
            padding: "0.8rem 1.2rem",
            borderRadius: "8px",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
          }}
        >
          {group || `Group ${idx + 1}`} {/* fallback label */}
        </button>
      ))}
    </div>
  );
}
