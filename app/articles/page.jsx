export const metadata = {
  title: "Guides and Articles | MoneyWise Calculator",
  alternates: { canonical: "https://www.moneywisecalculator.com/articles" },
}

import Link from "next/link"
import { Shell } from "../lib/shell"
import { getArticles } from "../lib/articles"

export default function ArticlesPage() {
  const articles = getArticles()
  return (
    <Shell>
      <style>{`
        .art-header { border-bottom: 2px solid #1a1a1a; padding-bottom: 1.5rem; margin-bottom: 2rem; }
        .art-eyebrow { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: #888; margin-bottom: .5rem; }
        .art-title { font-family: 'DM Serif Display', serif; font-size: clamp(2rem, 5vw, 3rem); line-height: 1.1; }
        .art-title em { font-style: italic; color: #b45309; }
        .art-list { display: flex; flex-direction: column; gap: 1px; background: #e0dbd3; border: 1px solid #e0dbd3; border-radius: 4px; overflow: hidden; }
        .art-row { background: #fff; padding: 1.25rem 1.5rem; display: flex; align-items: flex-start; gap: 1.5rem; transition: background .15s; text-decoration: none; color: inherit; }
        .art-row:hover { background: #fdf9f5; }
        .art-left { min-width: 90px; }
        .art-cat { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #b45309; margin-bottom: .2rem; }
        .art-time { font-size: 11px; color: #aaa; }
        .art-row-title { font-family: 'DM Serif Display', serif; font-size: 1.05rem; color: #1a1a1a; margin-bottom: .3rem; line-height: 1.3; }
        .art-excerpt { font-size: 12px; color: #888; line-height: 1.5; }
        .art-arrow { font-size: 1rem; color: #ccc; align-self: center; flex-shrink: 0; margin-left: auto; }
      `}</style>
      <div className="art-header">
        <p className="art-eyebrow">Personal finance</p>
        <h1 className="art-title">Guides &amp;<br /><em>Articles</em></h1>
      </div>
      <div className="art-list">
        {articles.map(a => (
          <Link href={`/articles/${a.slug}`} className="art-row" key={a.slug}>
            <div className="art-left">
              <p className="art-cat">{a.category}</p>
              <p className="art-time">{a.readTime}</p>
            </div>
            <div style={{ flex: 1 }}>
              <p className="art-row-title">{a.title}</p>
              <p className="art-excerpt">{a.excerpt}</p>
            </div>
            <span className="art-arrow">→</span>
          </Link>
        ))}
      </div>
    </Shell>
  )
}
