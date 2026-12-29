import { getArticles } from "./lib/articles"

export const dynamic = "force-static"

const SITE = "https://www.moneywisecalculator.com"

const PAGES = [
  ["", "2026-12-28", 1.0],
  ["/about", "2026-12-28", 0.5],
  ["/my-debt-story", "2026-12-28", 0.6],
  ["/contact", "2026-12-28", 0.3],
  ["/privacy", "2026-12-29", 0.3],
  ["/terms", "2026-12-28", 0.3],
  ["/articles", "2026-12-28", 0.7],
  ["/tools/mortgage", "2026-12-28", 0.9],
  ["/tools/retirement", "2026-12-28", 0.9],
  ["/tools/debt-payoff", "2026-12-28", 0.9],
  ["/tools/emergency-fund", "2026-12-28", 0.9],
  ["/tools/subscriptions", "2026-12-28", 0.9],
  ["/tools/single-debt-payoff", "2026-12-28", 0.9],
  ["/tools/high-yield-savings", "2026-12-28", 0.9],
  ["/tools/freelance-rate", "2026-12-28", 0.9],
  ["/tools/capital-gains-tax", "2026-12-29", 0.9],
  ["/tools/life-insurance", "2026-12-28", 0.9],
  ["/tools/rent-vs-buy", "2026-12-28", 0.9],
  ["/tools/roth-vs-traditional", "2026-12-28", 0.9],
  ["/tools/side-hustle-tax", "2026-12-28", 0.9],
  ["/tools/course-roi", "2026-12-28", 0.9],
  ["/tools/cancel-free-trials", "2026-12-29", 0.9],
  ["/tools/cd-penalty", "2026-12-28", 0.9],
  ["/course"],
]

export default function sitemap() {
  const pages = PAGES.map(([p, lastModified, priority]) => ({ url: SITE + p, ...(lastModified && { lastModified, priority }) }))
  const articles = getArticles().map(a => ({ url: `${SITE}/articles/${a.slug}`, lastModified: a.published || "2026-12-28", priority: 0.8 }))
  return [...pages, ...articles]
}
