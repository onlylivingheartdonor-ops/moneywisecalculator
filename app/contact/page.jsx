import { TopNav } from "../lib/shell"
export const metadata = {
  title: "Contact | MoneyWise Calculator",
  alternates: { canonical: "https://www.moneywisecalculator.com/contact" },
}

export default function Contact() {
  return (
    <>
    <TopNav />
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "2rem 1.5rem", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <h1>Contact</h1>
      <p><strong>Email:</strong> <a href="mailto:david@moneywisecalculator.com">david@moneywisecalculator.com</a></p>
      <p><a href="/">← MoneyWise home</a></p>
    </main>
    </>
  )
}
