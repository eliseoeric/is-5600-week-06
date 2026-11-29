import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bb b--black-10 mb3">
      <nav aria-label="Main navigation" className="flex items-center justify-between pa3 ph4-ns">
        <Link to="/" className="f3 fw6 dark-gray no-underline">Fullstack Prints</Link>
        <Link to="/" className="link dark-gray underline-hover">Products</Link>
      </nav>
    </header>
  );
}
