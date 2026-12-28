import { Shell } from "./shell"

// Site header and footer around a calculator page that has its own column width
export default function Frame({ children }) {
  return (
    <Shell>
      <style>{`.mw-page-wrap { max-width: none; padding: 0; } .she-nav, .sub-nav { display: none; }`}</style>
      {children}
    </Shell>
  )
}
