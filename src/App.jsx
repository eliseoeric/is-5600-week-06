import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';

import productData from './data/full-products';
import Header from './components/Header';
import CardList from './components/CardList';
import SingleView from './components/SingleView';
import Button from './components/Button';
import Search from './components/Search';

const limit = 10;

function App() {
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter products by tags
  const filteredProducts = useMemo(() => {
    if (!searchTerm) {
      return productData;
    }

    return productData.filter(product =>
      product.tags?.some(tag =>
        tag.title?.toLowerCase().includes(searchTerm)
      )
    );
  }, [searchTerm]);

  // Calculate total pages
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / limit)
  );

  // Load products for the current page
  useEffect(() => {
    const offset = (page - 1) * limit;

    setProducts(
      filteredProducts.slice(offset, offset + limit)
    );
  }, [page, filteredProducts]);

  // Handle search
  const handleSearch = (term) => {
    setSearchTerm(term.trim().toLowerCase());
    setPage(1);
  };

  // Next page
  const handleNext = () => {
    setPage(previousPage =>
      Math.min(previousPage + 1, totalPages)
    );
  };

  // Previous page
  const handlePrevious = () => {
    setPage(previousPage =>
      Math.max(previousPage - 1, 1)
    );
  };

  return (
    <div className="App">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <main className="pa3">

              <h1 className="tc">Products</h1>

              <Search handleSearch={handleSearch} />

              <p className="pl2 gray">
                {filteredProducts.length} products found
              </p>

              {products.length > 0 ? (
                <CardList products={products} />
              ) : (
                <div className="tc pa5">
                  <h2>No products found</h2>
                  <p>Try searching with a different tag.</p>
                </div>
              )}

              <div className="tc pa4">

                <Button
                  text="Previous"
                  handleClick={handlePrevious}
                  disabled={page === 1}
                />

                <span className="mh3">
                  Page {page} of {totalPages}
                </span>

                <Button
                  text="Next"
                  handleClick={handleNext}
                  disabled={page >= totalPages}
                />

              </div>

            </main>
          }
        />

        <Route
          path="/product/:id"
          element={<SingleView data={productData} />}
        />

      </Routes>
    </div>
  );
}

export default App;