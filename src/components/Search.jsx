import React from 'react';

export default function Search({ handleSearch, value }) {
  return (
    <form role="search" className="pv3 black-80" onSubmit={event => event.preventDefault()}>
      <label htmlFor="tag-search" className="db fw6 mb2">Search by tag</label>
      <input id="tag-search" type="search" value={value}
        onChange={event => handleSearch(event.target.value)}
        className="input-reset ba b--black-30 br2 pa3 w-100 measure"
        placeholder="Try texture, nature, or water" aria-describedby="tag-help" />
      <small id="tag-help" className="db mt2 gray">Matches any tag containing your search. Clear to show all prints.</small>
    </form>
  );
}
