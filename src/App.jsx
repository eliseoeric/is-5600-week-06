import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import CardList from "./components/CardList";
import SingleView from "./components/SingleView";

import productData from "./data/full-products.json";

function App() {
  return (
    <div className="App">
      <Header />

      <main>
        <Routes>
          <Route
            path="/"
            element={<CardList data={productData} />}
          />

          <Route
            path="/product/:id"
            element={<SingleView data={productData} />}
          />

          <Route
            path="*"
            element={
              <div className="tc pa5">
                <h2>Page not found</h2>
                <a href="/">Back to Products</a>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
