export default function Editor({ code, setCode }) {
  return (
    <textarea
      value={code}
      onChange={(e) => setCode(e.target.value)}
      rows={12}
      cols={60}
      style={{
        fontSize: "16px",
        padding: "10px",
        fontFamily: "monospace",
      }}
    />
  );
}
