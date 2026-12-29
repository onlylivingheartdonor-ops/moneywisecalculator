import { TopNav } from "../lib/shell"
export const metadata = {
  title: "Privacy Policy | MoneyWise Calculator",
  alternates: { canonical: "https://www.moneywisecalculator.com/privacy" },
}

export default function Privacy() {
  return (
    <>
    <TopNav />
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "2rem 1.5rem", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      
      <h1>Privacy Policy</h1>
      <p><strong>Last updated:</strong> December 29, 2026</p>
      
      <h2>Information Collection</h2>
      <p>MoneyWise Calculator does not collect personal information. All calculations are performed locally in your browser. No data is sent to our servers.</p>
      
      <h2>Cookies</h2>
      <p>The calculators do not save what you type. Cookies on this site come from Google AdSense and its advertising partners.</p>
      
      <h2>Third-Party Services</h2>
      <p>We use Cloudflare Web Analytics to count visits and measure page speed.</p>
      <p>We use Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</p>
      <p>Google&apos;s advertising cookies enable it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.</p>
      <p>You can opt out of personalized advertising from Google in <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>. You can opt out of some other vendors&apos; use of cookies for personalized advertising at <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.</p>
      
      <h2>Contact</h2>
      <p>Email: david@moneywisecalculator.com</p>
      
      <h2>Your Rights</h2>
      <p>You may request access to or deletion of any personal data we hold. Contact us at the email above.</p>
    </main>
    </>
  )
}