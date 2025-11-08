export default function JsonViewer({ data }) {
  if (!data || data.length === 0) return <p>No data loaded</p>;

  return (
    <div style={{ textAlign: "left", marginTop: "1rem" }}>
      {data.map((file, idx) => (
        <div key={idx} style={{ marginBottom: "1rem" }}>
          <h3>File {file.fileIndex}</h3>
          <pre>{JSON.stringify(file.data, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
}
