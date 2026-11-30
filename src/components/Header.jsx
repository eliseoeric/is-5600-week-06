import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <nav className="dt w-100 border-box pa3 ph5-ns">
      <Link
        className="dtc v-mid black link dim w-25 fw7 f4"
        to="/"
      >
        Fullstack Prints
      </Link>

      <div className="dtc v-mid w-75 tr">
        <Link className="link dim dark-gray f6 f5-ns dib mr4" to="/">
          Products
        </Link>

        <a className="link dim dark-gray f6 f5-ns dib mr4" href="/cart">
          Cart
        </a>

        <a className="link dim dark-gray f6 f5-ns dib" href="/contact">
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Header;