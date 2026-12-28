import SubscriptionCalculator from "./SubscriptionCalculator"
import Frame from "../../lib/frame"

const staticCss = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #faf8f4; font-family: 'DM Mono', monospace; color: #1a1a1a; }
  .sub-wrap { max-width: 780px; margin: 0 auto; padding: 2rem 1.5rem; }
  .sub-header { border-bottom: 2px solid #1a1a1a; padding-bottom: 1.5rem; margin-bottom: 2rem; }
  .sub-eyebrow { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: #888; margin-bottom: .5rem; }
  .sub-title { font-family: 'DM Serif Display', serif; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.1; }
  .sub-title em { font-style: italic; color: #0e7490; }
  .sub-card { background: #fff; border: 1px solid #e0dbd3; border-radius: 4px; padding: 1.5rem; margin-bottom: 1.5rem; }
  .sub-section-title { font-family: 'DM Serif Display', serif; font-size: 1.2rem; margin-bottom: 1rem; color: #1a1a1a; }
  .sub-nav { font-size: 12px; margin-bottom: 1.5rem; }
  .sub-nav a { color: #0e7490; text-decoration: none; }
  .sub-nav a:hover { text-decoration: underline; }
  .sub-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
  .sub-info-item { padding: .75rem; border-left: 2px solid #a5f3fc; }
  .sub-info-title { font-size: 12px; font-weight: 500; color: #1a1a1a; margin-bottom: .25rem; }
  .sub-info-body { font-size: 12px; color: #888; line-height: 1.5; }
  .sub-prose p { font-size: 13px; color: #444; line-height: 1.7; margin-bottom: .75rem; }
  .sub-prose p:last-child { margin-bottom: 0; }
  .sub-prose ul { font-size: 13px; color: #444; line-height: 1.8; padding-left: 1.2rem; margin-bottom: .75rem; }
  .sub-prose ul li { margin-bottom: .3rem; }
  .sub-tip-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .sub-tip-num { font-family: 'DM Serif Display', serif; font-size: 2rem; color: #a5f3fc; line-height: 1; margin-bottom: .4rem; }
  .sub-tip-title { font-size: 12px; font-weight: 500; color: #1a1a1a; margin-bottom: .25rem; }
  .sub-tip-body { font-size: 12px; color: #888; line-height: 1.5; }
  .sub-faq-item { border-bottom: 1px solid #e0dbd3; padding: 1rem 0; }
  .sub-faq-item:last-child { border-bottom: none; padding-bottom: 0; }
  .sub-faq-q { font-size: 13px; font-weight: 500; color: #1a1a1a; margin-bottom: .4rem; }
  .sub-faq-a { font-size: 13px; color: #555; line-height: 1.7; }
  .sub-related-links { display: flex; flex-wrap: wrap; gap: .5rem; }
  .sub-related-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .75rem; }
  .sub-related-link { font-size: 12px; padding: .35rem .75rem; border: 1px solid #e0dbd3; border-radius: 2px; color: #555; text-decoration: none; transition: all .15s; display: inline-block; }
  .sub-related-link:hover { border-color: #1a1a1a; color: #1a1a1a; }
  .sub-disclaimer { font-size: 11px; color: #888; line-height: 1.6; border-top: 1px solid #e0dbd3; padding-top: 1rem; margin-top: 1rem; }
  .sub-footer-links { display: flex; gap: 1rem; font-size: 11px; margin-top: .75rem; }
  .sub-footer-links a { color: #888; text-decoration: underline; }
  .sub-col-header { display: grid; grid-template-columns: 2fr 1fr 1.2fr 1fr 32px; gap: .6rem; margin-bottom: .4rem; padding: 0 .1rem; }
  .sub-col-label { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #aaa; }
  .sub-row { display: grid; grid-template-columns: 2fr 1fr 1.2fr 1fr 32px; gap: .6rem; margin-bottom: .5rem; align-items: end; }
  .sub-name-input { width: 100%; border: none; border-bottom: 1.5px solid #e0dbd3; background: transparent; font-family: 'DM Mono', monospace; font-size: .95rem; color: #1a1a1a; padding: .35rem 0; outline: none; transition: border-color .2s; }
  .sub-name-input:focus { border-color: #0e7490; }
  .sub-name-input::placeholder { color: #ccc; }
  .sub-num-input { width: 100%; border: none; border-bottom: 1.5px solid #e0dbd3; background: transparent; font-family: 'DM Mono', monospace; font-size: .95rem; color: #1a1a1a; padding: .35rem 0; outline: none; transition: border-color .2s; text-align: right; }
  .sub-num-input:focus { border-color: #0e7490; }
  .sub-freq-select { width: 100%; border: none; border-bottom: 1.5px solid #e0dbd3; background: transparent; font-family: 'DM Mono', monospace; font-size: .85rem; color: #555; padding: .35rem 0; outline: none; cursor: pointer; appearance: none; }
  .sub-freq-select:focus { border-color: #0e7490; }
  .sub-monthly-val { font-size: 12px; color: #888; text-align: right; padding-bottom: .4rem; align-self: end; }
  .sub-remove-btn { background: none; border: none; cursor: pointer; color: #ddd; font-size: .9rem; padding: .2rem; transition: color .15s; align-self: end; padding-bottom: .45rem; }
  .sub-remove-btn:hover { color: #b91c1c; }
  .sub-add-btn { display: flex; align-items: center; gap: .5rem; background: none; border: 1px dashed #e0dbd3; border-radius: 3px; width: 100%; padding: .65rem 1rem; font-family: 'DM Mono', monospace; font-size: 12px; color: #aaa; cursor: pointer; transition: all .15s; margin-bottom: 1.5rem; margin-top: .25rem; }
  .sub-add-btn:hover { border-color: #0e7490; color: #0e7490; }
  .sub-result-hero { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 1px; background: #e0dbd3; border: 1px solid #e0dbd3; border-radius: 2px; overflow: hidden; margin-bottom: 1.5rem; }
  .sub-result-cell { background: #fff; padding: 1rem; }
  .sub-result-label { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .3rem; }
  .sub-result-val { font-family: 'DM Serif Display', serif; font-size: 1.4rem; color: #1a1a1a; }
  .sub-result-val.teal { color: #0e7490; }
  .sub-result-val.amber { color: #92400e; }
  .sub-category-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; }
  .sub-category-cell { background: #faf8f4; border: 1px solid #e0dbd3; border-radius: 3px; padding: .9rem 1rem; }
  .sub-category-name { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #888; margin-bottom: .3rem; }
  .sub-category-val { font-family: 'DM Serif Display', serif; font-size: 1.2rem; color: #1a1a1a; }
  .sub-category-bar-wrap { height: 3px; background: #e0dbd3; border-radius: 2px; margin-top: .5rem; overflow: hidden; }
  .sub-category-bar { height: 100%; border-radius: 2px; transition: width .5s; }
  .sub-breakdown { margin-bottom: 1.5rem; }
  .sub-breakdown-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .6rem; }
  .sub-breakdown-list { display: flex; flex-direction: column; gap: .35rem; }
  .sub-breakdown-row { display: flex; align-items: center; gap: .75rem; padding: .6rem .9rem; background: #faf8f4; border-radius: 2px; font-size: 12px; }
  .sub-breakdown-name { flex: 1; color: #1a1a1a; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sub-breakdown-freq { font-size: 11px; color: #aaa; min-width: 60px; }
  .sub-breakdown-bar-wrap { flex: 1; height: 3px; background: #e0dbd3; border-radius: 2px; overflow: hidden; }
  .sub-breakdown-bar { height: 100%; border-radius: 2px; background: #0e7490; }
  .sub-breakdown-monthly { color: #888; min-width: 60px; text-align: right; }
  .sub-breakdown-annual { color: #1a1a1a; min-width: 60px; text-align: right; font-weight: 500; }
  .sub-worth-section { border: 1.5px dashed #a5f3fc; border-radius: 4px; padding: 1.25rem; margin-bottom: 1rem; }
  .sub-worth-title { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #0e7490; margin-bottom: .75rem; }
  .sub-worth-list { display: flex; flex-direction: column; gap: .5rem; margin-bottom: .75rem; }
  .sub-worth-row { display: flex; align-items: center; gap: .75rem; font-size: 12px; }
  .sub-worth-name { color: #1a1a1a; flex: 1; }
  .sub-worth-cost { color: #888; min-width: 70px; text-align: right; }
  .sub-worth-saving { font-size: 12px; color: #0e7490; margin-top: .25rem; min-height: 1.2em; }
  .sub-invest-section { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 4px; padding: 1.25rem; margin-top: 1rem; }
  .sub-invest-title { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #0369a1; margin-bottom: .25rem; }
  .sub-invest-subtitle { font-size: 12px; color: #0369a1; margin-bottom: 1rem; opacity: .8; }
  .sub-invest-rate-row { display: flex; align-items: center; gap: .75rem; margin-bottom: 1rem; }
  .sub-invest-rate-label { font-size: 12px; color: #555; white-space: nowrap; }
  .sub-invest-rate-input { width: 60px; border: none; border-bottom: 1.5px solid #bae6fd; background: transparent; font-family: 'DM Mono', monospace; font-size: 1rem; color: #1a1a1a; padding: .2rem .3rem; outline: none; text-align: center; transition: border-color .2s; }
  .sub-invest-rate-input:focus { border-color: #0369a1; }
  .sub-invest-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1px; background: #bae6fd; border: 1px solid #bae6fd; border-radius: 2px; overflow: hidden; }
  .sub-invest-cell { background: #f0f9ff; padding: .9rem 1rem; text-align: center; }
  .sub-invest-cell-label { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #0369a1; margin-bottom: .3rem; opacity: .8; }
  .sub-invest-cell-val { font-family: 'DM Serif Display', serif; font-size: 1.5rem; color: #0c4a6e; }
  .sub-invest-note { font-size: 11px; color: #0369a1; margin-top: .75rem; opacity: .7; line-height: 1.5; }
  @media (max-width: 640px) {
    .sub-col-header, .sub-row { grid-template-columns: 2fr 1fr 1fr 28px; }
    .sub-result-hero { grid-template-columns: 1fr 1fr; }
    .sub-info-grid, .sub-tip-grid, .sub-category-grid { grid-template-columns: 1fr; }
    .sub-invest-grid { grid-template-columns: 1fr; }
  }
`

const FAQ = [
  {
    q: "How do I find all my subscriptions?",
    a: "The most reliable method is to check your bank and credit card statements for recurring charges going back at least 13 months — annual subscriptions only appear once a year, so a shorter window will miss them. Also search your email inbox for words like 'receipt', 'subscription', 'renewal', or 'billing' to catch anything that charges a card you don't check regularly. Apple users can check subscriptions directly in the App Store under their account; Google Play users can find them in the Play Store under Payments."
  },
  {
    q: "Why does the calculator use 7% as the default investment return?",
    a: "7% is a commonly cited long-term average annual return for a diversified stock market portfolio, adjusted for inflation. It's based on historical data from broad indices like the S&P 500 over multi-decade periods. It's used as a default because it's a reasonable middle-ground estimate for long-term investing — not a guarantee. You can adjust it to match your actual situation: a high-yield savings account might use 4–5%, a conservative bond portfolio might use 3–4%, and a more aggressive equity portfolio might use 8–10%."
  },
  {
    q: "What's the difference between monthly and annual billing?",
    a: "Most subscription services offer both monthly and annual billing, with annual typically offered at a discount of 15–30%. The tradeoff is flexibility versus cost: monthly billing lets you cancel anytime without losing money, while annual billing locks you in for a year but costs less overall. This calculator normalizes both to a monthly equivalent so you can compare them accurately. For services you use consistently, annual billing is usually the better deal. For services you're trialing or use occasionally, monthly is safer."
  },
  {
    q: "How does subscription creep happen?",
    a: "Subscription creep happens because each individual charge feels too small to scrutinize. A $4.99 charge barely registers, but twelve of them add up to $720 a year. Services are also designed to make cancellation inconvenient — buried settings, multiple confirmation screens, offers to pause instead of cancel. Free trials that convert to paid subscriptions are a major source of forgotten charges. Regular audits, like the one this tool supports, are the most effective way to stay on top of it."
  },
  {
    q: "Should I cancel or pause a subscription I'm not using?",
    a: "Cancel unless you have a specific, concrete plan to use it within the next 30 days. The psychological pull of 'I might use it soon' is one of the main reasons people keep paying for things they don't use. Pausing is useful for seasonal services — a fitness app you use in winter, a gardening service you use in summer — where you have a clear return date in mind. For everything else, cancel. You can always resubscribe, and many services offer win-back discounts to returning customers."
  },
  {
    q: "Are shared or family plan subscriptions worth it?",
    a: "Almost always, yes — if you actually share them. A family plan at $20/month shared between four people costs $5 per person, versus $15–17 individually. The key is ensuring the plan is actually being used by everyone paying into it and that the cost split is fair. Enter your per-person share of any family plan rather than the total cost to get an accurate picture of your personal subscription spending."
  },
]

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: staticCss }} />
      <Frame><main className="sub-wrap">

        <div className="sub-header">
          <p className="sub-eyebrow">Personal Finance</p>
          <h1 className="sub-title">Subscription<br /><em>Cost Calculator</em></h1>
        </div>

        <p style={{ fontSize: "13px", color: "#555", lineHeight: "1.7", marginBottom: "1.5rem" }}>
          Free tool to track and audit your subscriptions. Add each service with its cost and billing frequency to see your true monthly and annual total. Use the worth-it audit to decide what to keep or cancel, then see what those cancelled subscriptions could grow into if invested instead.
        </p>

        {/* INTERACTIVE TOOL — client component */}
        <SubscriptionCalculator />

        {/* HOW IT WORKS */}
        <div className="sub-card">
          <p className="sub-section-title">How this calculator works</p>
          <div className="sub-prose">
            <p>Add each subscription with its cost and billing frequency. The calculator normalizes everything to a monthly equivalent — annual subscriptions are divided by 12, quarterly by 3 — so you can compare services billed on different schedules side by side. Results update live as you type.</p>
            <p>The worth-it audit lets you mark each subscription as keep or cancel. For anything marked cancel, the investment calculator shows what those freed-up dollars could grow into if invested monthly at a compound annual return — defaulting to 7%, a commonly cited long-term average for a diversified stock portfolio after inflation.</p>
            <p>The investment projection uses the standard future value of an annuity formula, treating cancelled subscription costs as regular monthly contributions. It is the same math used in retirement calculators — because the principle is identical: small consistent amounts, compounded over time, become surprisingly large numbers.</p>
          </div>
          <div className="sub-info-grid">
            <div className="sub-info-item">
              <p className="sub-info-title">Annual billing trap</p>
              <p className="sub-info-body">Annual subscriptions feel cheaper at signup but are easy to forget. A $99/year charge is $8.25/month — invisible until it hits your card. This calculator shows the true monthly cost of every billing cycle.</p>
            </div>
            <div className="sub-info-item">
              <p className="sub-info-title">Subscription creep</p>
              <p className="sub-info-body">Most people underestimate their total subscription spend by 40–50%. Each charge feels small individually; the cumulative annual total typically surprises. Seeing everything in one place is often the first time the real number becomes visible.</p>
            </div>
            <div className="sub-info-item">
              <p className="sub-info-title">The investment comparison</p>
              <p className="sub-info-body">The 7% default return reflects historical stock market averages adjusted for inflation. Adjust it to match your actual investment approach — a high-yield savings account might use 4–5%, while an aggressive equity portfolio might use 8–10%.</p>
            </div>
            <div className="sub-info-item">
              <p className="sub-info-title">Shared subscriptions</p>
              <p className="sub-info-body">If you share a subscription with others, enter your share of the cost. Family plans and shared streaming accounts have a lower per-person cost worth reflecting accurately in your totals.</p>
            </div>
          </div>
        </div>

        {/* WHY IT MATTERS */}
        <div className="sub-card">
          <p className="sub-section-title">Why subscription spending deserves a closer look</p>
          <div className="sub-prose">
            <p>Subscription spending has a unique psychological characteristic: it feels smaller than it is. A $15 charge does not trigger the same scrutiny as a $180 purchase, even though over a year they cost the same. Multiply that across a dozen subscriptions and the total often exceeds what people spend on clothing, dining out, or other categories they actively budget for.</p>
            <p>The average American household now spends over $900 per year on streaming services alone — before accounting for software, fitness memberships, food delivery, news, and the dozens of other recurring charges that have quietly become part of everyday life. The total figure, when tallied, is frequently double or triple what people estimate.</p>
            <p>What makes the investment angle particularly striking is how small amounts behave over time. Cancelling $30/month in forgotten subscriptions and investing it instead does not just save $360/year — at 7% annual return over 20 years, it becomes about $15,600. The subscriptions are not just costing you what they charge. They are costing you what that money could have become.</p>
          </div>
        </div>

        {/* TIPS */}
        <div className="sub-card">
          <p className="sub-section-title">How to audit and manage your subscriptions</p>
          <div className="sub-tip-grid">
            <div>
              <p className="sub-tip-num">01</p>
              <p className="sub-tip-title">Find every subscription first</p>
              <p className="sub-tip-body">Check your bank and credit card statements for recurring charges going back 13 months — annual subscriptions only show up once a year. Search your email inbox for "receipt" or "subscription" to catch anything you missed on statements.</p>
            </div>
            <div>
              <p className="sub-tip-num">02</p>
              <p className="sub-tip-title">Ask when you last used it</p>
              <p className="sub-tip-body">For each subscription, ask: when did I last use this, and would I notice if it disappeared? If you cannot remember the last time you opened an app or visited a site, that is a reliable signal it is not earning its cost.</p>
            </div>
            <div>
              <p className="sub-tip-num">03</p>
              <p className="sub-tip-title">Rotate streaming services</p>
              <p className="sub-tip-body">Subscribe to one streaming service, watch what you want over a month or two, then cancel and rotate to the next. Most have no cancellation penalty, and the content is not going anywhere. You get access to everything for the price of one.</p>
            </div>
            <div>
              <p className="sub-tip-num">04</p>
              <p className="sub-tip-title">Set renewal reminders</p>
              <p className="sub-tip-body">For any annual subscription you keep, set a calendar reminder 2–3 weeks before the renewal date. This gives you time to decide whether another year is worth it — and to cancel if not, rather than being auto-charged out of inertia.</p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="sub-card">
          <p className="sub-section-title">Frequently asked questions</p>
          {FAQ.map((item, i) => (
            <div className="sub-faq-item" key={i}>
              <p className="sub-faq-q">{item.q}</p>
              <p className="sub-faq-a">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="sub-disclaimer">
            This tool provides estimates for informational purposes only and does not constitute financial advice. Investment projections assume a fixed rate of return and do not account for taxes, fees, or market volatility.
          </div>


      </main></Frame>
    </>
  )
}
