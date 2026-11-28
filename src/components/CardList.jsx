import Card from './Card';

const CardList = ({ products = [] }) => {
  return (
    <div className="cf">
      {products.map((product) => (
        <Card key={product.id} {...product} />
      ))}
    </div>
  );
};

export default CardList;  
