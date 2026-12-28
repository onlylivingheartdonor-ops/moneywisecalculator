import FreelanceRateCalculator from "./FreelanceRateCalculator"
import Frame from "../../lib/frame"

const staticCss = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #faf8f4; font-family: 'DM Mono', monospace; color: #1a1a1a; }
  .fr-wrap { max-width: 780px; margin: 0 auto; padding: 2rem 1.5rem; }
  .fr-header { border-bottom: 2px solid #1a1a1a; padding-bottom: 1.5rem; margin-bottom: 2rem; }
  .fr-eyebrow { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: #888; margin-bottom: .5rem; }
  .fr-title { font-family: 'DM Serif Display', serif; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.1; }
  .fr-title em { font-style: italic; color: #6d28d9; }
  .fr-card { background: #fff; border: 1px solid #e0dbd3; border-radius: 4px; padding: 1.5rem; margin-bottom: 1.5rem; }
  .fr-section-title { font-family: 'DM Serif Display', serif; font-size: 1.2rem; margin-bottom: 1rem; color: #1a1a1a; }
  .fr-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-bottom: 1.25rem; }
  .fr-field-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.25rem; margin-bottom: 1.25rem; }
  .fr-field-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; display: block; margin-bottom: .4rem; }
  .fr-field-hint { font-size: 12px; color: #888; margin-top: .3rem; line-height: 1.5; }
  .fr-input-wrap { position: relative; }
  .fr-prefix { position: absolute; left: 0; top: .4rem; font-size: 1rem; color: #aaa; }
  .fr-suffix { position: absolute; right: 0; top: .4rem; font-size: 1rem; color: #aaa; }
  .fr-input { width: 100%; border: none; border-bottom: 1.5px solid #e0dbd3; background: transparent; font-family: 'DM Mono', monospace; font-size: 1.1rem; color: #1a1a1a; padding: .4rem 1.2rem .4rem 1.2rem; outline: none; transition: border-color .2s; }
  .fr-input.no-prefix { padding-left: 0; }
  .fr-input:focus { border-color: #6d28d9; }
  .fr-range-row { margin-bottom: 1.25rem; }
  .fr-range-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: .4rem; }
  .fr-range-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; }
  .fr-range-val { font-family: 'DM Serif Display', serif; font-size: 1.3rem; color: #6d28d9; }
  .fr-range { width: 100%; accent-color: #6d28d9; height: 4px; cursor: pointer; }
  .fr-result-hero { background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 4px; padding: 1.5rem; margin-bottom: 1.5rem; text-align: center; }
  .fr-result-eyebrow { font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: #5b21b6; margin-bottom: .3rem; }
  .fr-result-val { font-family: 'DM Serif Display', serif; font-size: 3.5rem; color: #5b21b6; line-height: 1; }
  .fr-result-sub { font-size: 12px; color: #5b21b6; margin-top: .5rem; line-height: 1.6; opacity: .75; }
  .fr-result-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1px; background: #e0dbd3; border: 1px solid #e0dbd3; border-radius: 2px; overflow: hidden; margin-bottom: 1.5rem; }
  .fr-result-cell { background: #fff; padding: 1rem 1.1rem; }
  .fr-result-cell-label { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .3rem; }
  .fr-result-cell-val { font-family: 'DM Serif Display', serif; font-size: 1.3rem; color: #1a1a1a; }
  .fr-result-cell-val.purple { color: #6d28d9; }
  .fr-result-cell-val.green { color: #166534; }
  .fr-result-cell-val.red { color: #b91c1c; }
  .fr-result-cell-val.amber { color: #b45309; }
  .fr-breakdown { margin-bottom: 1.5rem; }
  .fr-breakdown-title { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .6rem; }
  .fr-breakdown-rows { display: flex; flex-direction: column; gap: 0; }
  .fr-breakdown-row { display: flex; justify-content: space-between; align-items: center; padding: .6rem 0; border-bottom: 1px solid #f5f3ef; font-size: 13px; }
  .fr-breakdown-row:last-child { border-bottom: none; font-weight: 500; }
  .fr-breakdown-row-label { color: #555; }
  .fr-breakdown-row-val { font-family: 'DM Serif Display', serif; font-size: 1rem; color: #1a1a1a; }
  .fr-breakdown-row-val.neg { color: #b91c1c; }
  .fr-breakdown-row-val.result { color: #6d28d9; font-size: 1.15rem; }
  .fr-sanity-section { border: 1.5px dashed #ddd6fe; border-radius: 4px; padding: 1.25rem; margin-bottom: 1rem; }
  .fr-sanity-title { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #6d28d9; margin-bottom: .75rem; }
  .fr-sanity-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .fr-sanity-cell { }
  .fr-sanity-label { font-size: 11px; color: #888; margin-bottom: .2rem; line-height: 1.4; }
  .fr-sanity-val { font-family: 'DM Serif Display', serif; font-size: 1.3rem; color: #6d28d9; }
  .fr-sanity-sub { font-size: 11px; color: #aaa; margin-top: .15rem; }
  .fr-warn { font-size: 12px; color: #b45309; padding: .9rem 1rem; background: #fffbeb; border: 1px solid #fde68a; border-radius: 3px; margin-bottom: 1rem; line-height: 1.6; }
  .fr-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
  .fr-info-item { padding: .75rem; border-left: 2px solid #ddd6fe; }
  .fr-info-title { font-size: 12px; font-weight: 500; color: #1a1a1a; margin-bottom: .25rem; }
  .fr-info-body { font-size: 12px; color: #888; line-height: 1.5; }
  .fr-prose p { font-size: 13px; color: #444; line-height: 1.7; margin-bottom: .75rem; }
  .fr-prose p:last-child { margin-bottom: 0; }
  .fr-prose ul { font-size: 13px; color: #444; line-height: 1.8; padding-left: 1.2rem; margin-bottom: .75rem; }
  .fr-prose ul li { margin-bottom: .3rem; }
  .fr-faq-item { border-bottom: 1px solid #e0dbd3; padding: 1rem 0; }
  .fr-faq-item:last-child { border-bottom: none; padding-bottom: 0; }
  .fr-faq-q { font-size: 13px; font-weight: 500; color: #1a1a1a; margin-bottom: .4rem; }
  .fr-faq-a { font-size: 13px; color: #555; line-height: 1.7; }
  .fr-tip-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .fr-tip-num { font-family: 'DM Serif Display', serif; font-size: 2rem; color: #ddd6fe; line-height: 1; margin-bottom: .4rem; }
  .fr-tip-title { font-size: 12px; font-weight: 500; color: #1a1a1a; margin-bottom: .25rem; }
  .fr-tip-body { font-size: 12px; color: #888; line-height: 1.5; }
  .sub-nav { font-size: 12px; margin-bottom: 1.5rem; }
  .sub-nav a { color: #6d28d9; text-decoration: none; }
  .sub-nav a:hover { text-decoration: underline; }
  .fr-related-links { display: flex; flex-wrap: wrap; gap: .5rem; }
  .fr-related-label { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #888; margin-bottom: .75rem; }
  .fr-related-link { font-size: 12px; padding: .35rem .75rem; border: 1px solid #e0dbd3; border-radius: 2px; color: #555; text-decoration: none; transition: all .15s; display: inline-block; }
  .fr-related-link:hover { border-color: #1a1a1a; color: #1a1a1a; }
  .fr-disclaimer { font-size: 11px; color: #888; line-height: 1.6; border-top: 1px solid #e0dbd3; padding-top: 1rem; margin-top: 1rem; }
  .fr-footer-links { display: flex; gap: 1rem; font-size: 11px; margin-top: .75rem; }
  .fr-footer-links a { color: #888; text-decoration: underline; }
  @media (max-width: 600px) {
    .fr-field-row, .fr-field-row-3 { grid-template-columns: 1fr; }
    .fr-result-grid, .fr-sanity-grid { grid-template-columns: 1fr; }
    .fr-info-grid, .fr-tip-grid { grid-template-columns: 1fr; }
  }
`

const FAQ = [
  {
    q: "What's the most common mistake freelancers make when setting rates?",
    a: "Underestimating non-billable time. New freelancers often think they'll bill 40 hours every week, but the reality is that client communication, proposals, invoicing, marketing, and professional development can consume 30–50% of working hours. When you calculate rates based on 2,000 total hours instead of 1,200 billable hours, you undercharge by 40% or more. This calculator forces you to be honest about the split."
  },
  {
    q: "Why do I need to replace benefits as a freelancer?",
    a: "As an employee, your employer typically covers health insurance premiums (roughly $500–800/month), contributes to retirement (often 3–6% of salary), and pays half of your Social Security and Medicare taxes. When you go freelance, you pay for all of this yourself. The benefits replacement field helps you add that back into your required income so your freelance rate gives you an equivalent standard of living."
  },
  {
    q: "What's the difference between minimum viable rate and recommended rate?",
    a: "The minimum viable rate covers your costs and target income precisely — it's the absolute lowest you could charge and still meet your financial goals. The recommended rate adds a 20% buffer for unpaid gaps between clients, scope creep on fixed-price projects, slow-paying clients who take 60+ days to pay, and the general unpredictability of freelance income. Experienced freelancers recommend never charging the minimum viable rate — it leaves no margin for error."
  },
  {
    q: "How do I price fixed-price projects using my hourly rate?",
    a: "Estimate the hours, multiply by your hourly rate, then add a buffer (25–50%) for unexpected complexity. The buffer covers scope creep, extra revisions, and the risk that your estimate was optimistic. Many freelancers also have a minimum project fee — typically 2–3 hours of work — to make small projects worth the administrative overhead."
  },
  {
    q: "When should I raise my rates?",
    a: "Annually at minimum. Many freelancers raise rates every 12–18 months by 10–20%. The best time is when you're turning down work, when you've added significant new skills, or when you're moving into a more valuable niche. Notify existing clients 30–60 days in advance; new clients get the new rate immediately. Clients who value your work will stay; those who leave were often your most difficult clients anyway."
  },
  {
    q: "What's a realistic billable percentage for a freelancer?",
    a: "New freelancers often bill 50–60% of working hours — the rest goes to finding clients, proposals, and admin. Established freelancers with repeat clients and referral flow can reach 70–80%. Full-time agency owners or freelancers with significant business overhead may bill closer to 40–50% because they spend more time managing the business. Be honest in the slider — optimistic assumptions about billable time are the fastest path to an unprofitable freelance business."
  }
]

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: staticCss }} />
      <Frame><main className="fr-wrap">

        <div className="fr-header">
          <p className="fr-eyebrow">Freelance &amp; Self-Employment</p>
          <h1 className="fr-title">Freelance Rate<br /><em>Calculator</em></h1>
        </div>

        <p style={{ fontSize: "13px", color: "#555", lineHeight: "1.7", marginBottom: "1.5rem" }}>
          Free tool to calculate exactly what hourly rate to charge as a freelancer. Accounts for taxes, non-billable time, business expenses, and benefits replacement so you never undercharge again.
        </p>

        <FreelanceRateCalculator />

        {/* HOW IT WORKS */}
        <div className="fr-card">
          <p className="fr-section-title">How this calculator works</p>
          <div className="fr-prose">
            <p>Most freelancers set rates by guessing what the market will bear or copying what others charge. This calculator works the other way — it starts with what you need to earn and works backward to the hourly rate that gets you there, accounting for every cost that employed workers never have to think about.</p>
            <p>The key insight is billable hours. A 40-hour workweek doesn't mean 40 billable hours — client communication, proposals, invoicing, marketing, and professional development all take time that clients don't pay for directly. New freelancers typically bill 50–60% of their working hours; experienced freelancers with steady clients might reach 70–80%. The calculator lets you set this honestly rather than optimistically.</p>
            <p>Self-employment tax — 15.3% covering Social Security and Medicare — is added automatically because it's one of the most consistently underestimated costs of freelancing. Employees pay half this amount; self-employed workers pay both halves. Benefits replacement accounts for health insurance, retirement contributions, and other costs your employer previously covered.</p>
          </div>
          <div className="fr-info-grid">
            <div className="fr-info-item">
              <p className="fr-info-title">The 20% buffer</p>
              <p className="fr-info-body">The recommended rate adds 20% above the minimum viable rate. This covers gaps between clients, scope creep on fixed-price projects, slow-paying clients, and the general unpredictability of freelance income. Charging the minimum viable rate leaves no margin for error.</p>
            </div>
            <div className="fr-info-item">
              <p className="fr-info-title">Non-billable time</p>
              <p className="fr-info-body">Every hour spent on admin, marketing, or proposals is an hour not earning money. This is the most common reason freelancers undercharge — they calculate rates based on total working hours rather than the subset of hours actually billed to clients.</p>
            </div>
            <div className="fr-info-item">
              <p className="fr-info-title">Benefits replacement</p>
              <p className="fr-info-body">Health insurance alone for a freelancer typically costs $300–700/month depending on coverage and location. Add retirement contributions (aim for 10–15% of income), and benefits replacement easily adds $500–1,000/month to your required earnings.</p>
            </div>
            <div className="fr-info-item">
              <p className="fr-info-title">Project vs hourly rates</p>
              <p className="fr-info-body">Use your hourly rate as a baseline for project pricing, not the final number. Estimate hours, multiply by your rate, then add a buffer for scope creep. Many experienced freelancers charge project rates that imply $150–300/hr even when their stated hourly is lower.</p>
            </div>
          </div>
        </div>

        {/* WHY IT MATTERS */}
        <div className="fr-card">
          <p className="fr-section-title">Why freelancers consistently undercharge</p>
          <div className="fr-prose">
            <p>The most common freelance pricing mistake isn't charging too much — it's charging too little. Undercharging is so prevalent that most freelancers who have been in business for a few years can identify a period when they were working long hours for less than they would have earned as an employee, without realizing it at the time.</p>
            <p>The problem starts with comparison. A freelancer earning $75/hour thinks they're doing well because $75 feels like a lot — until you account for the 35% of working time that isn't billed, the $800/month in health insurance, the self-employment tax, the software subscriptions, and the months where client work slows down. At that point, the effective hourly rate is often closer to $30–40.</p>
            <p>There's also a psychological barrier: freelancers worry that raising rates will cost them clients. In practice, rate increases tend to improve the quality of clients rather than reducing their quantity — higher-paying clients are typically more professional, clearer in their requirements, and less likely to be difficult. The clients who leave when you raise your rate are often the ones you were glad to see go.</p>
          </div>
        </div>

        {/* REAL-WORLD EXAMPLE */}
        <div className="fr-card">
          <p className="fr-section-title">Real-world example: The true cost of undercharging</p>
          <div className="fr-prose">
            <p><strong>Meet Priya.</strong> She's a freelance designer who charges $50/hour. She works 40 hours/week, 48 weeks/year.</p>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
            <div style={{ background: "#fff1f2", padding: "1rem", borderRadius: "4px", border: "1px solid #fcd4d4" }}>
              <p style={{ fontSize: "12px", fontWeight: "500", color: "#b91c1c", marginBottom: ".5rem" }}>⚠️ What she thinks she earns</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}>$50/hr × 40 hrs × 48 weeks = $96,000/year</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}>She feels good — $96k is solid money.</p>
            </div>
            
            <div style={{ background: "#f0fdf4", padding: "1rem", borderRadius: "4px", border: "1px solid #b7d9c8" }}>
              <p style={{ fontSize: "12px", fontWeight: "500", color: "#166534", marginBottom: ".5rem" }}>✅ What she actually earns</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}>After 30% non-billable time, she bills only 28 hours/week = 1,344 billable hours/year.</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}><strong>Actual earnings:</strong> $50 × 1,344 = $67,200</p>
              <p style={{ fontSize: "13px", color: "#444", marginBottom: ".5rem" }}>Minus $8,000 in expenses + $15,000 benefits replacement + $9,000 SE tax = $35,200 before income tax.</p>
              <p style={{ fontSize: "13px", color: "#166534", fontWeight: "500", marginTop: ".5rem" }}>Her real hourly rate after everything is closer to $26/hour — less than a full-time employee with benefits.</p>
            </div>
          </div>
          
          <div style={{ marginTop: "1rem", padding: "1rem", background: "#f5f3ef", borderRadius: "4px" }}>
            <p style={{ fontSize: "13px", color: "#1a1a1a", fontWeight: "500", marginBottom: ".25rem" }}>The bottom line:</p>
            <p style={{ fontSize: "13px", color: "#444" }}>To keep $67,200 after expenses, benefits, self-employment tax and a 25% income tax rate, Priya needs to charge about <strong>$105–110/hour</strong>. She was undercharging by more than half — and didn't know it. Don't make the same mistake.</p>
          </div>
        </div>

        {/* TIPS */}
        <div className="fr-card">
          <p className="fr-section-title">How to charge what you're worth</p>
          <div className="fr-tip-grid">
            <div>
              <p className="fr-tip-num">01</p>
              <p className="fr-tip-title">Raise rates with new clients first</p>
              <p className="fr-tip-body">You don't have to raise rates on existing clients immediately. Charge your new rate to every new client from today forward. Within 6–12 months, your client mix shifts naturally toward higher-paying work as lower-rate clients churn or get moved up.</p>
            </div>
            <div>
              <p className="fr-tip-num">02</p>
              <p className="fr-tip-title">Anchor to value, not time</p>
              <p className="fr-tip-body">A logo that drives $500,000 in revenue for a client isn't worth $500 because it took 5 hours — it's worth a percentage of the value it creates. When scoping projects, understand the business impact and price accordingly rather than multiplying hours by rate.</p>
            </div>
            <div>
              <p className="fr-tip-num">03</p>
              <p className="fr-tip-title">Track your effective hourly rate</p>
              <p className="fr-tip-body">Divide every project invoice by the actual hours it took — including revisions, communication, and admin. If your effective rate on fixed-price projects consistently falls below your target, your estimates are optimistic and your project prices need to rise.</p>
            </div>
            <div>
              <p className="fr-tip-num">04</p>
              <p className="fr-tip-title">Revisit rates annually</p>
              <p className="fr-tip-body">Your rate should increase every year to account for inflation, increased experience, and growing demand for your skills. A freelancer who charged the same rate for five years has effectively taken a pay cut every year. Build annual rate reviews into your business calendar.</p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="fr-card">
          <p className="fr-section-title">Frequently asked questions</p>
          {FAQ.map((item, i) => (
            <div className="fr-faq-item" key={i}>
              <p className="fr-faq-q">{item.q}</p>
              <p className="fr-faq-a">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="fr-disclaimer">
            This tool provides estimates for informational purposes only and does not constitute financial advice.
          </div>


      </main></Frame>
    </>
  )
}