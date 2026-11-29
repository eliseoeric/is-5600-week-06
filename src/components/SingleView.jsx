import React from "react";
import { useParams, Link } from "react-router-dom";

export default function SingleView({ data }) {

  const { id } = useParams();

  const product = data.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <div className="tc pa5">
        <h2>Product not found</h2>
        <Link to="/">Back to Products</Link>
      </div>
    );
  }

  const {
    description,
    alt_description,
    user,
    urls,
    likes,
    tags
  } = product;

  const title = description || alt_description || "Untitled Print";

  return (
    <div className="mw8 center pa3 pa4-ns">

      <div className="mb4">
        <Link
          to="/"
          className="link blue"
        >
          ← Back to Products
        </Link>
      </div>

      <div className="flex flex-wrap">

        <div className="w-100 w-60-ns pa2">

          <img
            src={urls.regular}
            alt={title}
            className="w-100 br3"
          />

        </div>

        <div className="w-100 w-40-ns pa3">

          <h1 className="f2">
            {title}
          </h1>

          <h3 className="f4 fw4">
            Artist
          </h3>

          <p className="f5 gray">
            {user.first_name} {user.last_name}
          </p>

          <h3 className="f4 fw4">
            Product ID
          </h3>

          <p className="gray">
            {id}
          </p>

          <h3 className="f4 fw4">
            Likes
          </h3>

          <p className="f5">
            ♥️ {likes}
          </p>

          <h3 className="f4 fw4">
            Tags
          </h3>

          <div>
            {tags?.map((tag, index) => (
              <span
                key={`${tag.title}-${index}`}
                className="dib bg-light-gray br-pill pa2 ma1 f6"
              >
                {tag.title}
              </span>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}