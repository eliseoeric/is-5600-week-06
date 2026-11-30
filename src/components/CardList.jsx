
import React, { useState, useEffect, useMemo } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';

const CardList = ({ data }) => {
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState(data.slice(0, limit));
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = useMemo(() => {
    return data.filter((product) => {
      const tags = [
        ...(product.tags || []),
        ...(product.photo_tags || [])
      ];

      const tagText = tags
        .map((tag) =>
          typeof tag === 'string' ? tag : tag.title || ''
        )
        .join(' ')
        .toLowerCase();

      return tagText.includes(searchTerm);
    });
  }, [data, searchTerm]);

  const lastOffset = Math.max(
    0,
    Math.floor((filteredData.length - 1) / limit) * limit
  );

  const handleSearch = (search) => {
    setSearchTerm(search);
    setOffset(0);
  };

  // One function handles both Previous and Next
  const handlePage = (direction) => {
    setOffset((previousOffset) =>
      Math.max(
        0,
        Math.min(previousOffset + direction * limit, lastOffset)
      )
    );
  };

  useEffect(() => {
    setProducts(filteredData.slice(offset, offset + limit));
  }, [offset, filteredData]);

  return (
    <div className="cf pa2">
      <Search handleSearch={handleSearch} />

      <div className="cf mt2 mb2">
        {products.length > 0 ? (
          products.map((product) => (
            <Card key={product.id} {...product} />
          ))
        ) : (
          <p className="tc">No products found for this tag.</p>
        )}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button
          text="Previous"
          handleClick={() => handlePage(-1)}
          disabled={offset === 0}
        />

        <Button
          text="Next"
          handleClick={() => handlePage(1)}
          disabled={offset >= lastOffset}
        />
      </div>
    </div>
  );
};

export default CardList;
