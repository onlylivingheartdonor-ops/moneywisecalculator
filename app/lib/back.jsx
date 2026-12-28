import Link from "next/link"

// Returns to the calculator list on the home page
export default function BackButton({ padding = "1.25rem 1.5rem 0" }) {
  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding }}>
      <Link href="/#tools" style={{ display: "inline-block", border: "1px solid #1a1a1a", borderRadius: "2px", padding: ".6rem 1rem", background: "#fff", color: "#1a1a1a", fontFamily: "'DM Mono', monospace", fontSize: "13px", textDecoration: "none" }}>
        ← All calculators
      </Link>
    </div>
  )
}
