import React from 'react';

export default function Button({ text, handleClick, disabled }) {
  return (
    <button
      type="button"
      className={`f5 black inline-flex items-center pa3 ba border-box mr4 bg-white ${
        disabled
          ? 'o-50 not-allowed'
          : 'pointer bg-animate hover-bg-black hover-white'
      }`}
      onClick={handleClick}
      disabled={disabled}
    >
      <span className="pl1">{text}</span>
    </button>
  );
}