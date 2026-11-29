import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <nav className="dt w-100 border-box pa3 ph5-ns">
      <Link
        className="dtc v-mid black link dim w-25 f3 fw7"
        to="/"
        title="Home"
      >
        Fullstack Prints
      </Link>

      <div className="dtc v-mid w-75 tr">
        <Link
          className="link dim dark-gray f6 f5-ns dib mr3 mr4-ns"
          to="/"
          title="Products"
        >
          Products
        </Link>

        <a
          className="link dim dark-gray f6 f5-ns dib mr3 mr4-ns"
          href="/cart"
          title="Cart"
        >
          Cart
        </a>

        <a
          className="link dim dark-gray f6 f5-ns dib"
          href="/contact"
          title="Contact"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Header;