import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';

const CardList = ({ data }) => {
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  const limit = 20;

  const filteredData = data.filter(product =>
    !search || product.tags?.some(tag =>
      tag.title.toLowerCase().includes(search)
    )
  );

  const totalPages = Math.max(
    1, Math.ceil(filteredData.length / limit)
  );

  useEffect(() => {
    const start = (page - 1) * limit;
    setProducts(filteredData.slice(start, start + limit));
  }, [data, page, search]);

  const handlePagination = (e, direction) => {
    e.preventDefault();

    setPage(current =>
      Math.max(1, Math.min(totalPages, current + direction))
    );
  };

  const handleSearch = (term) => {
    setSearch(term.trim().toLowerCase());
    setPage(1);
  };

  return (
    <main className="mw9 center ph3">

      <Search handleSearch={handleSearch} />

      <div className="cf">
        {products.map(product => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      {products.length === 0 && (
        <p className="tc">No products found.</p>
      )}

      <div className="tc pv4">
        <Button
          text="Previous"
          handleClick={e => handlePagination(e, -1)}
          disabled={page === 1}
        />

        <span className="mr4">
          Page {page} of {totalPages}
        </span>

        <Button
          text="Next"
          handleClick={e => handlePagination(e, 1)}
          disabled={page >= totalPages}
        />
      </div>

    </main>
  );
};

export default CardList;