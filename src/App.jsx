import React, { useState, useCallback } from "react";
import IncrementButton from "./IncrementButton";

function App() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0); // just to test re-renders

  // ✅ useCallback ensures function identity doesn’t change on every render
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Counter: {count}</h1>
      <IncrementButton onIncrement={handleIncrement} />

      <div style={{ marginTop: "20px" }}>
        <h3>Other State: {other}</h3>
        <button
          onClick={() => setOther(other + 1)}
          style={{
            padding: "8px 16px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Update Other State
        </button>
      </div>
    </div>
  );
}

export default App;
