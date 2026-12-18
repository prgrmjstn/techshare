import { useMemo } from 'react'

export default function useSearch(articles, keyword) {
  return useMemo(() => {
    const query = keyword.trim().toLowerCase()

    if (!query) return articles

    return articles.filter((article) =>
      article.title.toLowerCase().includes(query) ||
      article.content.toLowerCase().includes(query)
    )
  }, [articles, keyword])
}