import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ArticleContext } from '../../context/ArticleContext';
import './ArticleList.css';

function ArticleList() {
  const { articles, loading } = useContext(ArticleContext);

  if (loading) return <p>Loading articles...</p>;

  return (
    <div className="article-list">
      <h2>Articles List</h2>
      {articles.length === 0 && <p>No articles found.</p>}

      <div className="card-container">
        {articles.map(article => (
          <div className="card" key={article.id}>
            <img
              src={`https://picsum.photos/300/200?random=${article.id}`}
              alt={article.title}
              className="card-image"
            />
            <div className="card-content">
              <h3>{article.title}</h3>
              <p>{article.body.substring(0, 80)}...</p>
              <Link to={`/article/${article.id}`}>
                <button className="view-btn">Read More</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArticleList;

