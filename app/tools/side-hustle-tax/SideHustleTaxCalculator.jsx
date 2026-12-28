"use client"

import { useState } from "react"
import { TAX, RATES, ordinaryTax } from "../../lib/tax"

function fmt(n) {
  return "$" + Math.round(n).toLocaleString("en-US")
}

// Single filer taking the standard deduction. "Other income" is treated as wages.
function calcTax(income, expenses, other, year) {
  const net = Math.max((income || 0) - (expenses || 0), 0)
  const wages = other || 0
  const seBase = net * 0.9235
  const socialSecurity = Math.min(seBase, Math.max(0, TAX[year].ssBase - wages)) * 0.124
  const se = seBase >= 400 ? socialSecurity + seBase * 0.029 : 0
  const std = TAX[year].single.std
  const before = Math.max(0, wages - std)
  const after = Math.max(0, wages + net - se / 2 - std)
  const fed = Math.max(0, ordinaryTax(after, year, "single") - ordinaryTax(before, year, "single"))
  const tax = se + fed
  const tops = TAX[year].single.brackets
  const index = after > 0 ? tops.filter(top => after > top).length : 0
  return { net, se, fed, tax, rate: after > 0 ? RATES[index] : 0, quarterly: tax / 4 }
}

const DUE = {
  2026: "Apr 15 2026, Jun 15 2026, Sep 15 2026, Jan 15 2027",
  2027: "Apr 15 2027, Jun 15 2027, Sep 15 2027, Jan 18 2028",
}

export default function SideHustleTaxCalculator() {
  const [income,   setIncome]   = useState("")
  const [expenses, setExpenses] = useState("")
  const [other,    setOther]    = useState("")
  const [results,  setResults]  = useState(null)
  const [year, setYear] = useState("2027")

  const handleCalculate = () => {
    const inc = parseFloat(income)
    if (!inc) return
    setResults(calcTax(inc, parseFloat(expenses), parseFloat(other), year))
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleCalculate()
  }

  return (
    <div className="she-card">
      <div className="she-field-row">
        <div className="she-field-block">
          <label className="she-field-label" htmlFor="income">Total side hustle income</label>
          <div className="she-input-wrap">
            <input id="income" className="she-input" type="number" min="0" placeholder="0"
              value={income} onChange={e => setIncome(e.target.value)} onKeyDown={handleKeyDown} />
          </div>
        </div>
        <div className="she-field-block">
          <label className="she-field-label" htmlFor="expenses">Business expenses</label>
          <div className="she-input-wrap">
            <input id="expenses" className="she-input" type="number" min="0" placeholder="0"
              value={expenses} onChange={e => setExpenses(e.target.value)} onKeyDown={handleKeyDown} />
          </div>
        </div>
      </div>
      <div className="she-field-block">
        <label className="she-field-label" htmlFor="other">
          Other income <span style={{ opacity: 0.6, fontSize: "10px" }}>(optional)</span>
        </label>
        <div className="she-input-wrap">
          <input id="other" className="she-input" type="number" min="0" placeholder="0"
            value={other} onChange={e => setOther(e.target.value)} onKeyDown={handleKeyDown} />
        </div>
        <p className="she-field-hint">Salary or other taxable earnings</p>
      </div>
      <div className="she-field-block">
        <label className="she-field-label" htmlFor="year">Tax year</label>
        <select id="year" className="she-input" value={year} onChange={e => { setYear(e.target.value); setResults(null) }}>
          <option value="2026">2026</option>
          <option value="2027">2027</option>
        </select>
      </div>
      <button className="she-btn" onClick={handleCalculate}>Calculate my tax estimate</button>

      {results && (
        <div style={{ marginTop: "1.5rem", borderTop: "1px solid #e0dbd3", paddingTop: "1.5rem" }}>
          <div className="she-result-grid">
            <div className="she-result-cell">
              <p className="she-result-label">Net income</p>
              <p className="she-result-val">{fmt(results.net)}</p>
            </div>
            <div className="she-result-cell">
              <p className="she-result-label">Self-employment tax</p>
              <p className="she-result-val accent">{fmt(results.se)}</p>
            </div>
            <div className="she-result-cell">
              <p className="she-result-label">Federal income tax</p>
              <p className="she-result-val accent">{fmt(results.fed)}</p>
            </div>
            <div className="she-result-cell">
              <p className="she-result-label">Total estimated tax</p>
              <p className="she-result-val accent">{fmt(results.tax)}</p>
            </div>
          </div>
          <div className="she-setaside">
            <p className="she-setaside-label">Recommended set-aside</p>
            <p className="she-setaside-val">{fmt(results.tax)}</p>
            <p className="she-setaside-sub">{results.net > 0 ? Math.round(results.tax / results.net * 100) : 0}% of net side income · top federal bracket {Math.round(results.rate * 100)}%</p>
          </div>
          <div className="she-quarterly">
            <div>
              <p className="she-q-label">Quarterly estimated payment</p>
              <p className="she-q-dates">Due: {DUE[year]}</p>
            </div>
            <p className="she-q-val">{fmt(results.quarterly)}</p>
          </div>
        </div>
      )}

    </div>
  )
}
