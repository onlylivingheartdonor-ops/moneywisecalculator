import { Shell } from "../../lib/shell"
import { ALL_TOOLS } from "../../lib/links"
import Link from "next/link"
import { getArticles, getArticle } from "../../lib/articles"

export const dynamicParams = false

export function generateStaticParams() {
  return getArticles().map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  return {
    title: `${article.title} | MoneyWise Calculator`,
    alternates: { canonical: `https://www.moneywisecalculator.com/articles/${slug}` },
  }
}

export default async function ArticlePage({ params }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) {
    return (
      <Shell>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "2rem", marginBottom: "1rem" }}>Article not found</h1>
          <a href="/articles" style={{ color: "#b45309", fontSize: "14px" }}>← Back to all articles</a>
        </div>
      </Shell>
    )
  }

  const relatedTool = ALL_TOOLS.find(t => t.slug === article.relatedTool)

  return (
    <Shell>
      <style>{`
        .art-back { font-size: 12px; color: #888; margin-bottom: 1.5rem; display: inline-block; text-decoration: none; }
        .art-back:hover { color: #1a1a1a; }
        .art-pg-header { border-bottom: 2px solid #1a1a1a; padding-bottom: 1.5rem; margin-bottom: 2rem; }
        .art-eyebrow { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: #b45309; margin-bottom: .5rem; }
        .art-pg-title { font-family: 'DM Serif Display', serif; font-size: clamp(1.6rem, 4vw, 2.4rem); line-height: 1.15; margin-bottom: 1rem; }
        .art-pg-meta { font-size: 12px; color: #888; display: flex; flex-wrap: wrap; gap: .35rem 1rem; }
        .art-intro { font-size: 14px; color: #444; line-height: 1.75; margin-bottom: 2rem; padding-bottom: 2rem; border-bottom: 1px solid #e0dbd3; font-style: italic; }
        .art-section { margin-bottom: 2rem; }
        .art-h2 { font-family: 'DM Serif Display', serif; font-size: 1.2rem; color: #1a1a1a; margin-bottom: .75rem; }
        .art-body { font-size: 13px; color: #444; line-height: 1.8; white-space: pre-line; }
        .art-tool-cta { background: #fff; border: 1px solid #e0dbd3; border-radius: 4px; padding: 1.25rem 1.5rem; margin: 2rem 0; display: flex; align-items: center; gap: 1rem; text-decoration: none; color: inherit; transition: border-color .15s; }
        .art-tool-cta:hover { border-color: #b45309; }
        .art-tool-icon { font-size: 1.5rem; flex-shrink: 0; }
        .art-tool-name { font-family: 'DM Serif Display', serif; font-size: 1rem; color: #1a1a1a; margin-bottom: .2rem; }
        .art-tool-desc { font-size: 12px; color: #888; line-height: 1.4; }
        .art-tool-btn { display: inline-block; padding: .5rem 1rem; background: #1a1a1a; color: #fff; font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; border-radius: 2px; white-space: nowrap; flex-shrink: 0; }
        .art-tool-cta:hover .art-tool-btn { background: #b45309; }
        @media (max-width: 500px) { .art-tool-cta { flex-direction: column; align-items: flex-start; } }
      `}</style>

      <a href="/articles" className="art-back">← All articles</a>

      <div className="art-pg-header">
        <p className="art-eyebrow">{article.category}</p>
        <h1 className="art-pg-title">{article.title}</h1>
        <div className="art-pg-meta">
          <span>By <a href="/about" style={{ textDecoration: "underline" }}>David Graham</a></span>
          <span>·</span>
          <span>{article.date}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>
      </div>

      <p className="art-intro">{article.intro}</p>

      {relatedTool && (
        <a href={`/tools/${relatedTool.slug}`} className="art-tool-cta">
          <span className="art-tool-icon">{relatedTool.icon}</span>
          <div style={{ flex: 1 }}>
            <p className="art-tool-name">{relatedTool.title}</p>
            <p className="art-tool-desc">Use the calculator to run the numbers for your specific situation.</p>
          </div>
          <span className="art-tool-btn">Open calculator →</span>
        </a>
      )}

      {article.sections.map((section, i) => (
        <div className="art-section" key={i}>
          <h2 className="art-h2">{section.heading}</h2>
          <p className="art-body">{section.body}</p>
        </div>
      ))}

      {article.sources?.length > 0 && (
        <div className="art-section">
          <h2 className="art-h2">Sources</h2>
          <ul className="art-body" style={{ whiteSpace: "normal", paddingLeft: "1.2rem" }}>
            {article.sources.map(s => (
              <li key={s.url}><a href={s.url} rel="noopener noreferrer" target="_blank" style={{ color: "#b45309" }}>{s.title}</a></li>
            ))}
          </ul>
        </div>
      )}

      {relatedTool && (
        <a href={`/tools/${relatedTool.slug}`} className="art-tool-cta">
          <span className="art-tool-icon">{relatedTool.icon}</span>
          <div style={{ flex: 1 }}>
            <p className="art-tool-name">Run the numbers yourself</p>
            <p className="art-tool-desc">{relatedTool.description}</p>
          </div>
          <span className="art-tool-btn">Open calculator →</span>
        </a>
      )}
    </Shell>
  )
}
