import { useState, useEffect } from "react";
import NewsItem from "./NewsItem";
import { useParams } from 'react-router-dom';

const NewsBoard = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { category } = useParams();

  const newsCategory = category || "general";

  useEffect(() => {
    setLoading(true);
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${newsCategory}&apiKey=${import.meta.env.VITE_API_KEY}`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        setArticles(data.articles);
        setLoading(false);
      });

  }, [newsCategory]);

  return (
    <div>
      <h2 className="text-center my-4">Latest <span className="badge bg-danger">News</span></h2>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        articles?.map((news, index) => {
          return <NewsItem key={index} title={news.title} description={news.description} src={news.urlToImage} url={news.url} />
        })
      )}
    </div>
  );
}

export default NewsBoard;