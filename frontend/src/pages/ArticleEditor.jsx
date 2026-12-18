import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { useAuth } from '../contexts/AuthContext.jsx'

const articlesUrl = `${import.meta.env.VITE_API_URL}/articles`

export default function ArticleEditor() {
  const { id } = useParams()
  const { user } = useAuth()

  if (id) return <EditArticle key={id} id={id} user={user} />
  return <ArticleForm user={user} />
}

function EditArticle({ id, user }) {
  const [article, setArticle] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    fetch(`${articlesUrl}/${id}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('記事を取得できませんでした。')
        return response.json()
      })
      .then(setArticle)
      .catch((error) => {
        if (error.name !== 'AbortError') setError(error.message)
      })

    return () => controller.abort()
  }, [id])

  if (error) return <p role="alert">{error}</p>
  if (!article) return <p>読み込み中…</p>
  if (user?.name !== article.author) return <p>自分の記事だけ編集できます。</p>

  return <ArticleForm user={user} article={article} />
}

function ArticleForm({ user, article }) {
  const navigate = useNavigate()
  const [title, setTitle] = useState(article?.title ?? '')
  const [content, setContent] = useState(article?.content ?? '')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(article)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!user || !title.trim() || !content.trim() || saving) return

    setSaving(true)
    setError('')

    const fields = { title: title.trim(), content }
    const data = isEditing
      ? fields
      : {
          ...fields,
          author: user.name,
          createdAt: new Date().toLocaleDateString('sv-SE'),
        }

    try {
      const response = await fetch(
        isEditing ? `${articlesUrl}/${article.id}` : articlesUrl,
        {
          method: isEditing ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        },
      )

      if (!response.ok) throw new Error()
      navigate('/')
    } catch {
      setError('記事を保存できませんでした。もう一度試してください。')
      setSaving(false)
    }
  }

  return (
    <>
      <h2>{isEditing ? '記事の編集' : '記事の作成'}</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label>
            タイトル
            <input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </label>
        </p>
        <p>
          <label>
            本文（Markdown）
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} required />
          </label>
        </p>
        <button type="submit" disabled={saving}>
          {isEditing ? '更新する' : '投稿する'}
        </button>
        {error && <p role="alert">{error}</p>}
      </form>

      <section>
        <h3>プレビュー</h3>
        <ReactMarkdown>{content}</ReactMarkdown>
      </section>
    </>
  )
}