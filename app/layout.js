export const viewport = { width: "device-width", initialScale: 1, maximumScale: 5 };

export const metadata = {
  title: "MoneyWise Calculator | Free Personal Finance Tools",
  description: "Free calculators for mortgage affordability, retirement savings, emergency funds, debt payoff, and more. Make smarter money decisions with tools that do the math for you.",
  
  openGraph: {
    title: "MoneyWise Calculator | Free Personal Finance Tools",
    description: "Free calculators for mortgage affordability, retirement savings, emergency funds, debt payoff, and more. Make smarter money decisions with tools that do the math for you.",
    url: "https://www.moneywisecalculator.com",                 // ← MUST CHANGE
    siteName: "moneywisecalculator.com",
    images: [
      {
        url: "https://www.moneywisecalculator.com/og-image.png", // ← MUST CHANGE
        width: 1200,
        height: 630,
        alt: "MoneyWise Calculator",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "MoneyWise Calculator | Free Personal Finance Tools",
    description: "Free calculators for mortgage affordability, retirement savings, emergency funds, debt payoff, and more. Make smarter money decisions with tools that do the math for you.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  authors: [{name: "David Graham" }],
  creator: "MoneyWise Calculators",
  publisher: "MoneyWise Calculators",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3475627763908800"
          crossOrigin="anonymous"
        ></script>
              <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "MoneyWise Calculators",
              description: "Free hub of financial calculators including mortgage affordability, retirement planning, debt payoff, investment analysis, and more. All tools run in your browser — no data is collected.",
              url: "https://www.moneywisecalculator.com",
              applicationCategory: "FinanceApplication",
              operatingSystem: "All",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
            }),
          }}
        />
    </head>
      <body>
        {children}
        {/* Cloudflare Web Analytics */}
        <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "b1b1298a6ed2419288461c5be9db7733"}'></script>
      </body>
    </html>
  );
}
