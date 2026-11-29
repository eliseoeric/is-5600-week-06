import React, { useState, useEffect } from "react";

import Card from "./Card";
import Button from "./Button";
import Search from "./Search";

const CardList = ({ data }) => {
  const limit = 10;

  // Store filtered products
  const [filteredData, setFilteredData] = useState(data);

  // Pagination offset
  const [offset, setOffset] = useState(0);

  // Products displayed on the current page
  const [products, setProducts] = useState(
    data.slice(0, limit)
  );

  // Update products whenever pagination or filtering changes
  useEffect(() => {
    setProducts(
      filteredData.slice(offset, offset + limit)
    );
  }, [offset, filteredData]);

  // Search products by tags
  const filterTags = (searchTerm) => {
    const term = searchTerm.trim().toLowerCase();

    if (term === "") {
      setFilteredData(data);
    } else {
      const filtered = data.filter((product) =>
        product.tags?.some((tag) =>
          tag.title.toLowerCase().includes(term)
        )
      );

      setFilteredData(filtered);
    }

    // Return to first page after searching
    setOffset(0);
  };

  // Handle both Previous and Next buttons
  const handlePagination = (direction) => {
    setOffset((currentOffset) => {
      const newOffset = currentOffset + direction * limit;

      return Math.max(
        0,
        Math.min(
          newOffset,
          Math.max(0, filteredData.length - 1)
        )
      );
    });
  };

  const hasPrevious = offset > 0;

  const hasNext = offset + limit < filteredData.length;

  return (
    <div className="cf pa3 pa4-ns">

      <div className="tc mb4">
        <h1 className="f2">Fullstack Prints</h1>

        <p className="gray">
          Explore our collection of prints
        </p>
      </div>

      {/* Search by product tags */}
      <Search handleSearch={filterTags} />

      <div className="mt4 mb4">

        {products.length > 0 ? (
          <div className="flex flex-wrap justify-center">
            {products.map((product) => (
              <Card
                key={product.id}
                {...product}
              />
            ))}
          </div>
        ) : (
          <div className="tc pa5">
            <h2>No products found</h2>
            <p>Try searching for another tag.</p>
          </div>
        )}

      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center pa4">

        <Button
          text="Previous"
          handleClick={() => handlePagination(-1)}
          disabled={!hasPrevious}
        />

        <span className="mh3 gray">
          Page {Math.floor(offset / limit) + 1} of{" "}
          {Math.max(1, Math.ceil(filteredData.length / limit))}
        </span>

        <Button
          text="Next"
          handleClick={() => handlePagination(1)}
          disabled={!hasNext}
        />

      </div>

    </div>
  );
};

export default CardList;