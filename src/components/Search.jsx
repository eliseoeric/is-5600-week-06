import React, { useState } from "react";

export default function Search({ handleSearch }) {
  const [search, setSearch] = useState("");

  const handleChange = (event) => {
    const value = event.target.value;

    setSearch(value);
    handleSearch(value.toLowerCase());
  };

  return (
    <div className="mw6 center ph3">

      <label className="db fw6 mb2">
        Search Products by Tags
      </label>

      <input
        type="text"
        value={search}
        onChange={handleChange}
        placeholder="Try marble, texture, red, orange..."
        className="input-reset ba b--black-20 pa3 w-100 br2"
      />

      <p className="f7 gray">
        Enter a keyword to filter products by tags.
      </p>

    </div>
  );
}