import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/templates/Layout.jsx'
import { useAuth } from './contexts/AuthContext.jsx'
import useSearch from './hooks/useSearch.js'
import Article from './pages/Article.jsx'
import ArticleEditor from './pages/ArticleEditor.jsx'

function ArticleList() {
  const [articles, setArticles] = useState([])
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const results = useSearch(articles, keyword)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/articles`)
      .then((response) => {
        if (!response.ok) throw new Error()
        return response.json()
      })
      .then(setArticles)
      .catch(() => setError('記事を取得できませんでした'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <h2>記事一覧</h2>
      <label>
        記事を検索{' '}
        <input
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="タイトルや本文で検索"
        />
      </label>

      {loading && <p>読み込み中…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && results.length === 0 && (
        <p>記事が見つかりません。</p>
      )}

      {results.map((article) => (
        <article key={article.id} className="article-card">
          <Link to={`/articles/${article.id}`}>
            <h3>{article.title}</h3>
            <p>{article.author} · {article.createdAt}</p>
          </Link>
        </article>
      ))}
    </>
  )
}

export default function App() {
  const { user } = useAuth()

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<ArticleList />} />
          <Route path="/articles/:id" element={<Article />} />
          <Route
            path="/create"
            element={user ? <ArticleEditor /> : <Navigate to="/" replace />}
          />
          <Route
            path="/articles/:id/edit"
            element={user ? <ArticleEditor /> : <Navigate to="/" replace />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}