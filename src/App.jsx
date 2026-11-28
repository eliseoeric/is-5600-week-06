import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import productData from './data/full-products';
import Header from './components/Header';
import CardList from './components/CardList';
import SingleView from './components/SingleView';
import Search from './components/Search';

const pageSize = 10;

function App() {
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(productData);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / pageSize)
  );

  useEffect(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    setProducts(filteredProducts.slice(start, end));
  }, [page, filteredProducts]);

  const handleSearch = (search) => {
    const results = productData.filter((product) =>
      !search || product.tags?.some((tag) => {
        const title = typeof tag === 'string' ? tag : tag.title;
        return (title ?? '').toLowerCase().includes(search);
      })
    );

    setFilteredProducts(results);
    setPage(1);
  };

  return (
    <div className="App">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Search handleSearch={handleSearch} />

              {products.length > 0 ? (
                <CardList products={products} />
              ) : (
                <p className="tc pa4">No products found.</p>
              )}

              <div className="tc pa4">
                <button
                  className="pa2 mr3 pointer"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {page} of {totalPages}
                </span>

                <button
                  className="pa2 ml3 pointer"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </button>
              </div>
            </>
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
