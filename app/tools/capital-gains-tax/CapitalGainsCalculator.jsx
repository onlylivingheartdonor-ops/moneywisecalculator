"use client"

import { useState } from "react"
import { TAX, ordinaryTax, longTermTax } from "../../lib/tax"

function fmt(num) { return "$" + Math.round(num).toLocaleString("en-US") }
function fmtDec(num) { return "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }

export default function CapitalGainsCalculator() {
  const [salePrice, setSalePrice] = useState("")
  const [purchasePrice, setPurchasePrice] = useState("")
  const [holdingPeriod, setHoldingPeriod] = useState("long")
  const [income, setIncome] = useState("")
  const [results, setResults] = useState(null)
  const [year, setYear] = useState("2026")
  const [status, setStatus] = useState("single")

  const calculate = () => {
    const sale = parseFloat(salePrice)
    const purchase = parseFloat(purchasePrice)
    const annualIncome = parseFloat(income) || 0
    if (!sale || !purchase) return
    const gain = sale - purchase
    const isLoss = gain < 0
    const absGain = Math.abs(gain)
    let taxRate = 0, taxOwed = 0
    if (!isLoss) {
      const base = holdingPeriod === "long"
        ? longTermTax(annualIncome, gain, year, status)
        : ordinaryTax(annualIncome + gain, year, status) - ordinaryTax(annualIncome, year, status)
      const niit = Math.max(0, Math.min(gain, annualIncome + gain - TAX[year][status].niit)) * 0.038
      taxOwed = base + niit
      taxRate = gain > 0 ? taxOwed / gain : 0
    }
    setResults({ gain, isLoss, absGain, taxRate, taxOwed, netProceeds: sale - taxOwed })
  }

  return (
    <div className="igt-card">
      <div className="igt-field-row">
        <div>
          <label className="igt-field-label">Sale price</label>
          <div className="igt-input-wrap">
            <span className="igt-prefix">$</span>
            <input className="igt-input" type="number" placeholder="0" value={salePrice} onChange={e => setSalePrice(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="igt-field-label">Purchase price</label>
          <div className="igt-input-wrap">
            <span className="igt-prefix">$</span>
            <input className="igt-input" type="number" placeholder="0" value={purchasePrice} onChange={e => setPurchasePrice(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="igt-field-row">
        <div>
          <label className="igt-field-label">Holding period</label>
          <select className="igt-select" value={holdingPeriod} onChange={e => setHoldingPeriod(e.target.value)}>
            <option value="long">Long-term (over 1 year)</option>
            <option value="short">Short-term (1 year or less)</option>
          </select>
        </div>
        <div>
          <label className="igt-field-label">Annual taxable income</label>
          <div className="igt-input-wrap">
            <span className="igt-prefix">$</span>
            <input className="igt-input" type="number" placeholder="0" value={income} onChange={e => setIncome(e.target.value)} />
          </div>
          <p className="igt-field-label" style={{ marginTop: ".3rem", fontSize: "10px" }}>After deductions, not counting this gain</p>
        </div>
      </div>

      <div className="igt-field-row">
        <div>
          <label className="igt-field-label">Year of sale</label>
          <select className="igt-select" value={year} onChange={e => { setYear(e.target.value); setResults(null) }}>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
          </select>
        </div>
        <div>
          <label className="igt-field-label">Filing status</label>
          <select className="igt-select" value={status} onChange={e => { setStatus(e.target.value); setResults(null) }}>
            <option value="single">Single</option>
            <option value="joint">Married filing jointly</option>
          </select>
        </div>
      </div>

      <button className="igt-calc-btn" onClick={calculate}>Calculate tax owed →</button>

      {results && (
        <div className="igt-results">
          <div className="igt-result-grid">
            <div className="igt-result-cell">
              <p className="igt-result-label">Capital gain / loss</p>
              <p className={`igt-result-val ${results.isLoss ? "red" : "green"}`}>
                {results.isLoss ? `-${fmt(results.absGain)}` : fmt(results.gain)}
              </p>
            </div>
            <div className="igt-result-cell">
              <p className="igt-result-label">Effective rate on gain</p>
              <p className="igt-result-val">{results.isLoss ? "N/A" : `${(results.taxRate * 100).toFixed(1)}%`}</p>
            </div>
            <div className="igt-result-cell">
              <p className="igt-result-label">Tax owed</p>
              <p className={`igt-result-val ${results.taxOwed > 0 ? "red" : ""}`}>
                {results.isLoss ? "$0" : fmtDec(results.taxOwed)}
              </p>
            </div>
            <div className="igt-result-cell">
              <p className="igt-result-label">Net proceeds</p>
              <p className="igt-result-val green">{fmtDec(results.netProceeds)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}