// All articles live in content/articles.json. The article writer on the PC adds to that file.
import data from "../../content/articles.json"

// Newest first: by publish date, then by "order" for the original guides
const ARTICLES = [...data].sort(
  (a, b) => (b.published || "").localeCompare(a.published || "") || (b.order || 0) - (a.order || 0)
)

export function getArticles() {
  return ARTICLES
}

export function getArticle(slug) {
  return ARTICLES.find(a => a.slug === slug)
}
