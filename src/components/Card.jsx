import React from "react";
import { Link } from "react-router-dom";

const Card = ({
  description,
  alt_description,
  id,
  user,
  urls,
  likes,
  tags
}) => {
  const title = description || alt_description || "Untitled Print";

  return (
    <div className="fl w-100 w-50-m w-25-l pa2">

      <Link
        to={`/product/${id}`}
        className="link dark-gray"
      >

        <article className="ba b--black-10 br3 overflow-hidden shadow-1">

          <img
            src={urls.small}
            alt={title}
            className="db w-100"
            style={{
              height: "220px",
              objectFit: "cover"
            }}
          />

          <div className="pa3">

            <h3 className="f5 mt0 mb2">
              {title}
            </h3>

            <p className="f6 gray mv2">
              Artist: {user.first_name} {user.last_name}
            </p>

            <p className="f6 mv2">
              ♥️ {likes} Likes
            </p>

            <div className="mt3">
              {tags?.slice(0, 3).map((tag, index) => (
                <span
                  key={`${tag.title}-${index}`}
                  className="dib bg-light-gray br-pill pa2 mr1 mb1 f7"
                >
                  {tag.title}
                </span>
              ))}
            </div>

          </div>

        </article>

      </Link>

    </div>
  );
};

export default Card;