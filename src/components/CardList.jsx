import React, { useEffect, useState } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';

export default function CardList({ data }) {
  const limit = 10;
  const [search, setSearch] = useState('');
  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState(() => data.slice(0, limit));
  const [filteredData, setFilteredData] = useState(data);

  // Filter the full dataset first, then paginate the matches.
  const filterTags = value => {
    const term = value.trim().toLowerCase();
    setSearch(value);
    setFilteredData(data.filter(product => !term || product.tags?.some(
      tag => tag.title.toLowerCase().includes(term)
    )));
    setOffset(0);
  };

  useEffect(() => {
    setProducts(filteredData.slice(offset, offset + limit));
  }, [offset, limit, filteredData]);

  const lastOffset = Math.max(0, Math.floor((filteredData.length - 1) / limit) * limit);
  const handlePage = direction => {
    setOffset(current => Math.max(0, Math.min(lastOffset, current + direction * limit)));
  };

  return (
    <section aria-labelledby="products-heading">
      <h1 id="products-heading" className="f2 mb2">Explore the prints</h1>
      <Search handleSearch={filterTags} value={search} />
      <p role="status" className="gray">
        {filteredData.length ? `Showing ${offset + 1}–${Math.min(offset + limit, filteredData.length)} of ${filteredData.length} prints` : 'No prints match this tag.'}
      </p>
      <div className="cf" data-testid="product-list">
        {products.map(product => <Card key={product.id} {...product} />)}
      </div>
      <nav aria-label="Product pagination" className="flex items-center justify-center flex-wrap pv3">
        <Button text="Previous" handleClick={() => handlePage(-1)} disabled={offset === 0} />
        <span className="ph2">Page {filteredData.length ? Math.floor(offset / limit) + 1 : 0} of {Math.ceil(filteredData.length / limit)}</span>
        <Button text="Next" handleClick={() => handlePage(1)} disabled={offset + limit >= filteredData.length} />
      </nav>
    </section>
  );
}
