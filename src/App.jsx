import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import CardList from './components/CardList';
import SingleView from './components/SingleView';
import productData from './data/full-products.json';

export default function App() {
  return (
    <div className="App">
      <Header />
      <main className="mw9 center ph3 pb4">
        <Routes>
          <Route path="/" element={<CardList data={productData} />} />
          <Route path="/product/:id" element={<SingleView data={productData} />} />
          <Route path="*" element={<section className="pa4"><h1>Page not found</h1><Link to="/">Browse products</Link></section>} />
        </Routes>
      </main>
    </div>
  );
}
