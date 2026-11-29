import React from 'react';

export default function Button({
  text,
  handleClick,
  disabled = false
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={`f5 inline-flex items-center pa3 ba border-box mr4 ${
        disabled
          ? 'bg-light-gray gray'
          : 'black bg-white hover-bg-black hover-white pointer'
      }`}
    >
      <span className="pl1">{text}</span>
    </button>
  );
}