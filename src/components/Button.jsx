import React from "react";

export default function Button({
  text,
  handleClick,
  disabled = false
}) {
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`f6 link br2 ph3 pv2 mb2 dib white bn ${
        disabled
          ? "bg-gray"
          : "bg-blue pointer"
      }`}
      style={{
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1
      }}
    >
      {text}
    </button>
  );
}