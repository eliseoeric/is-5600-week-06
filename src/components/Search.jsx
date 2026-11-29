import React, { useState } from 'react';

export default function Search({ handleSearch }) {
  const [search, setSearch] = useState('');

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(search.trim().toLowerCase());
  };

  const handleClear = () => {
    setSearch('');
    handleSearch('');
  };

  return (
    <form
      className="pt4 pb4 pl2 black-80"
      onSubmit={handleSubmit}
    >
      <fieldset className="cf bn ma0 pa0">
        <div className="flex flex-wrap items-center mb2">

          <input
            className="f6 f5-l input-reset black-80 ba b--black-20 bg-white pa3 br2 mr2"
            placeholder="Tag Search"
            value={search}
            onChange={handleChange}
            type="text"
          />

          <button
            className="f6 pa3 white bg-black bn br2 pointer mr2"
            type="submit"
          >
            Search
          </button>

          <button
            className="f6 pa3 black bg-light-gray bn br2 pointer"
            type="button"
            onClick={handleClear}
          >
            Clear
          </button>

        </div>

        <small className="f6 black-60 db mb2">
          Enter a keyword to filter by tags
        </small>
      </fieldset>
    </form>
  );
}