import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ArticleDetail.css';

function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(() => {
        setArticle(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Chargement de l'article...</p>;
  if (!article) return <p>Article non trouvé.</p>;

  return (
    <div className="article-detail">
      <h2>{article.title}</h2>
      <p>{article.body}</p>
      <Link to="/">
        <button>Retour à la liste</button>
      </Link>
    </div>
  );
}

export default ArticleDetail;