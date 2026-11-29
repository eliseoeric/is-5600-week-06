import React from 'react';
import { Link, useParams } from 'react-router-dom';

export default function SingleView({ data }) {
  const { id } = useParams();
  const product = data.find(item => item.id === id);
  if (!product) {
    return <section className="pa4"><h1>Product not found</h1><Link to="/">Back to products</Link></section>;
  }
  const { user } = product;
  const title = product.description || product.alt_description || 'Untitled print';
  return (
    <article className="bg-white center mw7 ba b--black-10 br2 mv4">
      <div className="pa3"><Link to="/" className="link dark-gray underline">Back to products</Link></div>
      <img src={product.urls.regular} alt={product.alt_description || title} className="db w-100" />
      <div className="pa3">
        <h1 className="f3">{title}</h1>
        <p>By {user.first_name} {user.last_name}</p>
        <p className="gray">Product ID: {id}</p>
        <p>{product.likes} Likes</p>
        <h2 className="f5">Tags</h2>
        <ul className="list pl0 flex flex-wrap">
          {(product.tags || []).map((tag, index) => <li key={`${tag.title}-${index}`} className="bg-near-white ba b--black-10 br-pill ph3 pv2 mr2 mb2">{tag.title}</li>)}
        </ul>
      </div>
    </article>
  );
}
