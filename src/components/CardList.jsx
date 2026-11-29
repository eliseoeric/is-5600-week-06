import React from 'react';
import Card from './Card';

const CardList = ({ products = [] }) => {
  return (
    <div className="cf pa2">
      {products.map((product) => (
        <Card key={product.id} {...product} />
      ))}
    </div>
  );
};

export default CardList;