import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchNews } from "../services/newsApi";
import NewsCard from "../components/NewsCard";
import Loader from "../components/Loader";

const Home = () => {
  const { category = "general" } = useParams();
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadArticle = async () => {
      setIsLoading(true);
      try {
        const data = await fetchNews(category);
        setArticles(data);
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        setError(error);
      }
    };
    loadArticle();
  }, [category]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section>
      <h1 className="page-title">{category} News</h1>
      <div className="news-main-container">
        {articles?.articles?.map((article, index) => (
          <NewsCard key={index} article={article} id={index + 1} />
        ))}
      </div>
    </section>
  );
};

export default Home;
