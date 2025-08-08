import React, { createContext, useState, useEffect } from 'react';


export const ArticleContext = createContext();

export function ArticleProvider({ children }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load articles from JSONPlaceholder API
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        setLoading(false);
      });
  }, []);

  // Add new article
  const addArticle = (title, body) => {
    const newArticle = {
      userId: 1,
      id: articles.length + 1,
      title,
      body,
    };
    setArticles([newArticle, ...articles]);
  };

  return (
    <ArticleContext.Provider value={{ articles, addArticle, loading }}>
      {children}
    </ArticleContext.Provider>
  );
}
// import React, { createContext, useState, useEffect } from 'react';

// export const ArticleContext = createContext();

// export function ArticleProvider({ children }) {
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/posts')
//       .then(res => res.json())
//       .then(data => {
//         setArticles(data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setArticles([]);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <ArticleContext.Provider value={{ articles, loading }}>
//       {children}
//     </ArticleContext.Provider>
//   );
// }

// export default ArticleProvider;
