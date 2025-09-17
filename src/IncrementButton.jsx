import React from "react";

const IncrementButton = React.memo(({ onIncrement }) => {
  console.log("🔄 Button rendered");
  return (
    <button
      onClick={onIncrement}
      style={{
        padding: "10px 20px",
        background: "blue",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
       Increment
    </button>
  );
});

export default IncrementButton;
