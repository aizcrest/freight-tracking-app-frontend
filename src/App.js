import { useState } from "react";

function App() {
  const [packageNumber, setPackageNumber] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const searchPackage = async () => {
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        `http://localhost:5001/api/packages/${packageNumber}`
      );

      if (!response.ok) {
        setError("Package not found");
        return;
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Freight Package Tracking</h2>

      <input
        type="text"
        placeholder="Enter package number"
        value={packageNumber}
        onChange={(e) => setPackageNumber(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      <button onClick={searchPackage}>
        Search
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p>
            <strong>Package:</strong> {result.packageNumber}
          </p>

          <p>
            <strong>Status:</strong> {result.status}
          </p>

          <p>
            <strong>AI Message:</strong> {result.aiMessage}
          </p>
        </div>
      )}

      {error && (
        <p style={{ color: "red", marginTop: "20px" }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default App;