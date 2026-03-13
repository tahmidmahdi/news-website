import React from "react";
import { useNavigate } from "react-router-dom";

const PLACEHOLDER_IMAGE = "https://placehold.co/400×180?text=No+Image";
const NewsCard = ({ article, id }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/news/${id}`, { state: article });
  };
  return (
    <div className="news-card" onClick={handleClick}>
      <img
        src={article.urlToImage || PLACEHOLDER_IMAGE}
        alt={article.title}
        className="card-image"
        onError={(e) => {
          e.target.src = PLACEHOLDER_IMAGE;
        }}
      />
      <div className="card-body">
        <span className="card-source">{article.source.name}</span>
        <h2 className="card-title">{article.title}</h2>
        <p className="card-desc">{article.description}</p>
        <span className="card-date">
          {new Date(article.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>
    </div>
  );
};

export default NewsCard;
