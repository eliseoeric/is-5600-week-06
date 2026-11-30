
import React from 'react';

export default function Button({ text, handleClick, disabled = false }) {
  return (
    <button
      type="button"
      className={`f5 no-underline black inline-flex items-center pa3 ba border-box mr4 ${
        disabled
          ? 'bg-light-gray o-50'
          : 'bg-animate hover-bg-black hover-white pointer'
      }`}
      onClick={handleClick}
      disabled={disabled}
    >
      <span className="pl1">{text}</span>
    </button>
  );
}
