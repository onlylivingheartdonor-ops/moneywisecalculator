import { Shell } from "./shell"
import BackButton from "./back"

// Site header and footer around a calculator page that has its own column width
export default function Frame({ children }) {
  return (
    <Shell>
      <style>{`.mw-page-wrap { max-width: none; padding: 0; } .she-nav, .sub-nav { display: none; }`}</style>
      <BackButton />
      {children}
      <BackButton padding="0 1.5rem 2rem" />
    </Shell>
  )
}
