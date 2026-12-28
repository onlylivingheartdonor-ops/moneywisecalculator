"use client"
import { useState } from "react"
import { Shell } from "../../lib/shell"
import BackButton from "../../lib/back"

const css = `
  .hy-title { font-family:'DM Serif Display',serif;font-size:clamp(2rem,5vw,3rem);line-height:1.1;border-bottom:2px solid #1a1a1a;padding-bottom:1.25rem;margin-bottom:1.5rem; }
  .hy-title em { font-style:italic;color:#166534; }
  .hy-card { background:#fff;border:1px solid #e0dbd3;border-radius:4px;padding:1.5rem;margin-bottom:1.5rem; }
  .hy-row { display:grid;grid-template-columns:1fr 1fr;gap:1.25rem;margin-bottom:1.25rem; }
  .hy-label { display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#888;margin-bottom:.4rem; }
  .hy-input { width:100%;min-width:0;border:none;border-bottom:1.5px solid #e0dbd3;background:transparent;font-family:'DM Mono',monospace;font-size:1.1rem;padding:.4rem 0; }
  .hy-out { display:grid;grid-template-columns:1fr 1fr;gap:1rem;background:#eaf5ee;border-radius:4px;padding:1.25rem;margin-bottom:1rem; }
  .hy-val { font-family:'DM Serif Display',serif;font-size:1.8rem;color:#166534; }
  .hy-small { font-size:13px;color:#555;line-height:1.7;margin-bottom:.75rem; }
  .hy-card h2 { font-family:'DM Serif Display',serif;font-size:1.2rem;font-weight:400;margin-bottom:.75rem; }
  .hy-card h3 { font-size:13px;margin:.9rem 0 .3rem; }
  @media(max-width:600px){ .hy-row,.hy-out { grid-template-columns:1fr; } }
`

const money = n => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const FREQUENCIES = [["Annually", 1], ["Quarterly", 4], ["Monthly", 12], ["Daily", 365]]

export default function HighYieldSavingsPage() {
  const [deposit, setDeposit] = useState("10000")
  const [rate, setRate] = useState("4.5")
  const [months, setMonths] = useState("12")
  const [perYear, setPerYear] = useState(12)

  const p = Math.max(parseFloat(deposit) || 0, 0)
  const r = Math.max(parseFloat(rate) || 0, 0) / 100
  const m = Math.max(parseFloat(months) || 0, 0)
  const balance = n => p * Math.pow(1 + r / n, n * m / 12)

  return (
    <Shell>
      <style>{css}</style>
      <BackButton padding="0 0 1.25rem" />
      <h1 className="hy-title">High-Yield Savings<br /><em>&amp; CD Calculator</em></h1>
      <p className="hy-small">Calculate the interest earned on a high-yield savings account or certificate of deposit, and compare how often it compounds.</p>

      <div className="hy-card">
        <div className="hy-row">
          <label><span className="hy-label">Deposit amount ($)</span><input className="hy-input" type="number" min="0" value={deposit} onChange={e => setDeposit(e.target.value)} /></label>
          <label><span className="hy-label">Annual interest rate (%)</span><input className="hy-input" type="number" min="0" step="0.05" value={rate} onChange={e => setRate(e.target.value)} /></label>
        </div>
        <div className="hy-row">
          <label><span className="hy-label">Term (months)</span><input className="hy-input" type="number" min="0" value={months} onChange={e => setMonths(e.target.value)} /></label>
          <label><span className="hy-label">Compounding</span>
            <select className="hy-input" value={perYear} onChange={e => setPerYear(Number(e.target.value))}>
              {FREQUENCIES.map(([label, n]) => <option key={n} value={n}>{label}</option>)}
            </select>
          </label>
        </div>
        <div className="hy-out">
          <div><span className="hy-label">Interest earned</span><p className="hy-val">{money(balance(perYear) - p)}</p></div>
          <div><span className="hy-label">Final balance</span><p className="hy-val">{money(balance(perYear))}</p></div>
        </div>
        <p className="hy-small">Same deposit, other compounding: {FREQUENCIES.map(([label, n]) => `${label.toLowerCase()} ${money(balance(n) - p)}`).join(" · ")}</p>
      </div>

      <div className="hy-card">
        <h2>How this calculator works</h2>
        <p className="hy-small">Enter your deposit, the yearly interest rate and the term in months. Compounding is how often interest is added to your balance, after which that interest earns interest too. Daily compounding pays a little more than monthly, which pays more than yearly.</p>
        <h3>APY and APR</h3>
        <p className="hy-small">Banks advertise APY, which already includes compounding. APR does not. If you have an APY, choose Annually so compounding is not counted twice.</p>
        <h3>Savings account or CD?</h3>
        <p className="hy-small">A high-yield savings account has a rate that can change at any time, and you can take money out when you need it. A CD fixes the rate for a set term and usually charges a penalty for early withdrawal. Keep emergency money where you can reach it, and use CDs for money you will not need before they mature.</p>
        <h3>CD ladders</h3>
        <p className="hy-small">A ladder splits your money across CDs that mature at different times, so part of it comes free regularly while the rest keeps earning a fixed rate.</p>
        <h3>Safety and tax</h3>
        <p className="hy-small">Deposits at FDIC-insured banks are covered up to $250,000 per depositor, per bank, for each ownership category. Interest is taxable as ordinary income, and this calculator shows the amount before tax.</p>
      </div>
      <BackButton padding="0" />
    </Shell>
  )
}
