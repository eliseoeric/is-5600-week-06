import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';

const CardList = ({ data }) => {
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [filteredData, setFilteredData] = useState(data);
  const [products, setProducts] = useState(
    data.slice(0, limit)
  );

  const filterTags = (searchTerm) => {
    const term = searchTerm.trim().toLowerCase();

    const filtered = data.filter((product) =>
      term === '' ||
      product.tags?.some((tag) =>
        tag.title.toLowerCase().includes(term)
      )
    );

    setFilteredData(filtered);
    setOffset(0);
    setProducts(filtered.slice(0, limit));
  };

  const handlePagination = (direction) => {
    const newOffset = offset + direction * limit;

    if (
      newOffset >= 0 &&
      newOffset < filteredData.length
    ) {
      setOffset(newOffset);
    }
  };

  useEffect(() => {
    setProducts(
      filteredData.slice(offset, offset + limit)
    );
  }, [offset, limit, filteredData]);

  return (
    <div className="cf pa2">

      <Search handleSearch={filterTags} />

      <div className="mt2 mb2">
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map((product) => (
            <Card key={product.id} {...product} />
          ))
        )}
      </div>

      <div className="flex items-center justify-center pa4">

        <Button
          text="Previous"
          handleClick={() => handlePagination(-1)}
          disabled={offset === 0}
        />

        <Button
          text="Next"
          handleClick={() => handlePagination(1)}
          disabled={
            offset + limit >= filteredData.length
          }
        />

      </div>
    </div>
  );
};

export default CardList;