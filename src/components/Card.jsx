import React from 'react';
import { Link } from 'react-router-dom';

export default function Card({ description, alt_description, id, user, urls, likes }) {
  const title = description || alt_description || 'Untitled print';
  return (
    <article className="fl w-100 w-50-ns w-25-l pa2">
      <Link to={`/product/${id}`} className="db link dim tc dark-gray" aria-label={`View ${title}`}>
        <img src={urls.small} alt={alt_description || title} loading="lazy"
          className="w-100 db br2" style={{ height: '13rem', objectFit: 'cover' }} />
        <h2 className="f5 fw6 truncate mb2">{title}</h2>
        <p className="f6 gray mt0 mb2">{user.first_name} {user.last_name}</p>
        <p className="f6 gray mt0">{likes} Likes</p>
      </Link>
    </article>
  );
}
