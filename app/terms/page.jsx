import { TopNav } from "../lib/shell"
export const metadata = {
  title: "Terms of Service | MoneyWise Calculator",
  alternates: { canonical: "https://www.moneywisecalculator.com/terms" },
}

export default function Terms() {
  return (
    <>
    <TopNav />
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "2rem 1.5rem", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      
      <h1>Terms of Service</h1>
      <p><strong>Last updated:</strong> June 2026</p>
      
      <h2>No Financial Advice</h2>
      <p>MoneyWise Calculator provides educational tools and estimates only. Nothing on this site constitutes financial advice. All calculations are estimates based on the numbers you provide. Actual results may vary.</p>
      
      <h2>No Warranty</h2>
      <p>The calculators are provided "as is" without any warranty. We are not responsible for financial decisions you make based on calculator outputs.</p>
      
      <h2>Limitation of Liability</h2>
      <p>To the fullest extent permitted by law, MoneyWise Calculator shall not be liable for any damages arising from your use of this site.</p>
      
      <h2>Use of Calculators</h2>
      <p>You may embed our calculators on your own website for free, provided you link back to moneywisecalculator.com and do not modify the calculator code.</p>
      
      <h2>Changes to Terms</h2>
      <p>We may update these terms at any time. Continued use of the site constitutes acceptance of updated terms.</p>
      
      <h2>Contact</h2>
      <p>david@moneywisecalculator.com</p>
    </main>
    </>
  )
}