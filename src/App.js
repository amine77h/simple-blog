
import { Routes, Route, Link } from 'react-router-dom';
import ArticleList from './components/ArticleList/ArticleList';
import ArticleDetail from './components/ArticleDetail/ArticleDetail';
import NewArticleForm from './components/NewArticleForm/NewArticleForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>SimpleBlog</h1>
        <nav>
          <Link to="/">Accueil</Link> | <Link to="/new">Nouveau Article</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ArticleList />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          <Route path="/new" element={<NewArticleForm />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>© 2025 SimpleBlog - Tous droits réservés</p>
      </footer>
    </div>
  );
}

export default App;
