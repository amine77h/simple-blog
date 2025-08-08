import React, { useState, useContext } from 'react';
import { ArticleContext } from '../../context/ArticleContext';
import { useNavigate } from 'react-router-dom';
import './NewArticleForm.css';

function NewArticleForm() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { addArticle } = useContext(ArticleContext);
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();

    if (title.trim() === '' || body.trim() === '') {
      setError('Les deux champs sont obligatoires.');
      setSuccess('');
      return;
    }

    addArticle(title, body);
    setError('');
    setSuccess('Article publié avec succès !');

    // Optionnel : retourner à la liste après 1.5 sec
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  return (
    <div className="new-article-form">
      <h2>Publier un nouvel article</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Titre :</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Titre de l'article"
          />
        </div>
        <div>
          <label>Contenu :</label>
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Contenu de l'article"
          />
        </div>
        <button type="submit">Publier</button>
      </form>
      {error && <p className="error-msg">{error}</p>}
      {success && <p className="success-msg">{success}</p>}
    </div>
  );
}

export default NewArticleForm;
