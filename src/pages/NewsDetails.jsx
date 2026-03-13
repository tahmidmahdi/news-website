import { ArrowLeft, ArrowRight } from "lucide-react";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const NewsDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const article = location.state;
  console.log(article);

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <article className="detail-container">
      <button onClick={handleBack} className="back-btn">
        <ArrowLeft size={14} /> Back
      </button>
      {article.urlToImage ? (
        <img
          src={article.urlToImage}
          alt={article.title}
          className="detail-image"
        />
      ) : (
        <img
          src="https://placehold.co/400×180?text=No+Image"
          alt={article.title}
          className="detail-image"
        />
      )}

      <div className="details-source">{article.source.name}</div>
      <h1 className="details-title">{article.title}</h1>
      <p className="details-articles">{article.description}</p>
      <p className="details-articles">{article.content}</p>
      <a href={article.url} target="_blank" className="read-more-btn">
        Read full Article <ArrowRight size={14} />
      </a>
    </article>
  );
};

export default NewsDetails;
