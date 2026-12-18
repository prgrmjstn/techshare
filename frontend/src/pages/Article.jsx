import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function Article() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  const articleUrl = `${import.meta.env.VITE_API_URL}/articles/${id}`
  const canDelete = Boolean(user && article && user.name === article.author)

  useEffect(() => {
    const controller = new AbortController()

    fetch(articleUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('記事を取得できませんでした')
        return response.json()
      })
      .then(setArticle)
      .catch((error) => {
        if (error.name !== 'AbortError') setError(error.message)
      })

    return () => controller.abort()
  }, [articleUrl])

  async function handleDelete() {
    if (!canDelete || deleting) return
    if (!window.confirm('この記事を削除しますか？')) return

    setDeleting(true)
    setError('')

    try {
      const response = await fetch(articleUrl, { method: 'DELETE' })
      if (!response.ok) throw new Error()
      navigate('/')
    } catch {
      setError('記事を削除できませんでした。')
      setDeleting(false)
    }
  }

  return (
    <>
      <Link to="/">記事一覧に戻る</Link>
      {error && <p role="alert">{error}</p>}
      {!article && !error && <p>読み込み中…</p>}
      {article && (
        <article>
          <h2>{article.title}</h2>
          <p>{article.author} · {article.createdAt}</p>
          <ReactMarkdown>{article.content}</ReactMarkdown>
                    {canDelete && (
            <>
              <Link to={`/articles/${article.id}/edit`}>編集</Link>{' '}
              <button type="button" onClick={handleDelete} disabled={deleting}>
                削除
              </button>
            </>
          )}
        </article>
      )}
    </>
  )
}