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
      className={`f5 black bg-white inline-flex items-center pa3 ba border-box mr4 ${
        disabled
          ? 'o-50'
          : 'pointer hover-bg-black hover-white'
      }`}
    >
      {text}
    </button>
  );
}