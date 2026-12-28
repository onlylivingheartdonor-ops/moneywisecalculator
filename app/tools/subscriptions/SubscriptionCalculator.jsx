"use client"

import { useState } from "react"



const FREQ_OPTIONS = [
  { value: "weekly",    label: "Weekly",    perMonth: 52 / 12 },
  { value: "monthly",   label: "Monthly",   perMonth: 1 },
  { value: "quarterly", label: "Quarterly", perMonth: 1 / 3 },
  { value: "annual",    label: "Annual",    perMonth: 1 / 12 },
]

const CATEGORIES = [
  { key: "streaming", label: "Streaming",      color: "#0e7490" },
  { key: "software",  label: "Software",        color: "#7c3aed" },
  { key: "fitness",   label: "Fitness",         color: "#166534" },
  { key: "news",      label: "News & Media",    color: "#92400e" },
  { key: "food",      label: "Food & Delivery", color: "#b91c1c" },
  { key: "other",     label: "Other",           color: "#888"    },
]

function toMonthly(cost, freq) {
  const f = FREQ_OPTIONS.find(o => o.value === freq)
  return (parseFloat(cost) || 0) * (f ? f.perMonth : 1)
}

function fmtK(n) {
  if (n >= 1000000) return "$" + (n / 1000000).toFixed(2) + "M"
  if (n >= 1000)    return "$" + (n / 1000).toFixed(1) + "K"
  return "$" + Math.round(n)
}

function investGrowth(annualSaving, returnRate, years) {
  const monthly = annualSaving / 12
  const mr = returnRate / 100 / 12
  const n  = years * 12
  if (mr === 0) return monthly * n
  return monthly * ((Math.pow(1 + mr, n) - 1) / mr)
}

let _id = 10
export default function SubscriptionCalculator() {
  const [subs, setSubs] = useState([
    { id: 1, name: "Netflix",       cost: "15.49", freq: "monthly",   category: "streaming" },
    { id: 2, name: "Spotify",       cost: "10.99", freq: "monthly",   category: "streaming" },
    { id: 3, name: "iCloud+",       cost: "2.99",  freq: "monthly",   category: "software"  },
    { id: 4, name: "Gym",           cost: "40.00", freq: "monthly",   category: "fitness"   },
    { id: 5, name: "Microsoft 365", cost: "99.99", freq: "annual",    category: "software"  },
  ])
  const [worthIt,    setWorthIt]    = useState({})
  const [returnRate, setReturnRate] = useState("7")

  const addSub    = () => setSubs(prev => [...prev, { id: _id++, name: "", cost: "", freq: "monthly", category: "other" }])
  const removeSub = (id) => { if (subs.length === 1) return; setSubs(prev => prev.filter(s => s.id !== id)) }
  const update    = (id, field, value) => setSubs(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s))

  const valid      = subs.filter(s => s.name && parseFloat(s.cost) > 0)
  const monthly    = valid.reduce((sum, s) => sum + toMonthly(s.cost, s.freq), 0)
  const annual     = monthly * 12
  const daily      = monthly / 30.44
  const sorted     = [...valid].sort((a, b) => toMonthly(b.cost, b.freq) - toMonthly(a.cost, a.freq))
  const maxMonthly = sorted.length > 0 ? toMonthly(sorted[0].cost, sorted[0].freq) : 1

  const cancelSubs    = valid.filter(s => worthIt[s.id] === false)
  const cancelCount   = cancelSubs.length
  const cancelMonthly = cancelSubs.reduce((sum, s) => sum + toMonthly(s.cost, s.freq), 0)
  const cancelAnnual  = cancelMonthly * 12

  const rr    = parseFloat(returnRate) || 7
  const inv5  = cancelAnnual > 0 ? investGrowth(cancelAnnual, rr, 5)  : 0
  const inv10 = cancelAnnual > 0 ? investGrowth(cancelAnnual, rr, 10) : 0
  const inv20 = cancelAnnual > 0 ? investGrowth(cancelAnnual, rr, 20) : 0

  const catTotals = CATEGORIES.map(cat => ({
    ...cat,
    monthly: valid.filter(s => s.category === cat.key).reduce((sum, s) => sum + toMonthly(s.cost, s.freq), 0),
  })).filter(c => c.monthly > 0).sort((a, b) => b.monthly - a.monthly)
  const maxCat = catTotals.length > 0 ? catTotals[0].monthly : 1

  return (
    <>
      <div className="sub-card">
        <div className="sub-col-header">
          <span className="sub-col-label">Service</span>
          <span className="sub-col-label" style={{ textAlign: "right" }}>Cost</span>
          <span className="sub-col-label">Frequency</span>
          <span className="sub-col-label" style={{ textAlign: "right" }}>Per month</span>
          <span />
        </div>

        {subs.map(s => {
          const mo = toMonthly(s.cost, s.freq)
          return (
            <div className="sub-row" key={s.id}>
              <input className="sub-name-input" placeholder="e.g. Netflix, Gym..."
                value={s.name} onChange={e => update(s.id, "name", e.target.value)} />
              <input className="sub-num-input" type="number" min="0" step="0.01" placeholder="0.00"
                value={s.cost} onChange={e => update(s.id, "cost", e.target.value)} />
              <select className="sub-freq-select" value={s.freq}
                onChange={e => update(s.id, "freq", e.target.value)}>
                {FREQ_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <span className="sub-monthly-val">{mo > 0 ? "$" + mo.toFixed(2) : "-"}</span>
              <button className="sub-remove-btn" onClick={() => removeSub(s.id)}>x</button>
            </div>
          )
        })}

        <button className="sub-add-btn" onClick={addSub}>+ Add subscription</button>

        {valid.length > 0 && (
          <>
            <div className="sub-result-hero">
              <div className="sub-result-cell">
                <p className="sub-result-label">Per month</p>
                <p className="sub-result-val teal">${monthly.toFixed(2)}</p>
              </div>
              <div className="sub-result-cell">
                <p className="sub-result-label">Per year</p>
                <p className="sub-result-val amber">${Math.round(annual).toLocaleString("en-US")}</p>
              </div>
              <div className="sub-result-cell">
                <p className="sub-result-label">Per day</p>
                <p className="sub-result-val">${daily.toFixed(2)}</p>
              </div>
              <div className="sub-result-cell">
                <p className="sub-result-label">Subscriptions</p>
                <p className="sub-result-val">{valid.length}</p>
              </div>
            </div>

            {catTotals.length > 0 && (
              <div className="sub-category-grid">
                {catTotals.map((cat, i) => (
                  <div className="sub-category-cell" key={i}>
                    <p className="sub-category-name">{cat.label}</p>
                    <p className="sub-category-val">${Math.round(cat.monthly * 12)}/yr</p>
                    <div className="sub-category-bar-wrap">
                      <div className="sub-category-bar" style={{ width: Math.round(cat.monthly / maxCat * 100) + "%", background: cat.color }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="sub-breakdown">
              <p className="sub-breakdown-label">Sorted by cost -- highest first</p>
              <div className="sub-breakdown-list">
                {sorted.map(s => {
                  const mo = toMonthly(s.cost, s.freq)
                  const freqLabel = FREQ_OPTIONS.find(o => o.value === s.freq)?.label || ""
                  return (
                    <div className="sub-breakdown-row" key={s.id}>
                      <span className="sub-breakdown-name">{s.name}</span>
                      <span className="sub-breakdown-freq">{freqLabel}</span>
                      <div className="sub-breakdown-bar-wrap">
                        <div className="sub-breakdown-bar" style={{ width: Math.round(mo / maxMonthly * 100) + "%" }} />
                      </div>
                      <span className="sub-breakdown-monthly">${mo.toFixed(2)}/mo</span>
                      <span className="sub-breakdown-annual">${Math.round(mo * 12)}/yr</span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="sub-worth-section">
              <p className="sub-worth-title">Worth-it audit -- keep or cancel?</p>
              <div className="sub-worth-list">
                {valid.map(s => {
                  const mo    = toMonthly(s.cost, s.freq)
                  const state = worthIt[s.id]
                  return (
                    <div className="sub-worth-row" key={s.id}>
                      <div style={{ display: "flex", gap: ".6rem", flex: 1, alignItems: "center" }}>
                        <button onClick={() => setWorthIt(prev => ({ ...prev, [s.id]: true }))}
                          style={{ fontSize: "12px", padding: ".2rem .6rem", border: "1px solid", borderRadius: "2px", cursor: "pointer", fontFamily: "inherit", transition: "all .15s",
                            background: state === true  ? "#eaf5ee" : "none",
                            borderColor: state === true ? "#166534" : "#e0dbd3",
                            color: state === true       ? "#166534" : "#aaa" }}>Keep</button>
                        <button onClick={() => setWorthIt(prev => ({ ...prev, [s.id]: false }))}
                          style={{ fontSize: "12px", padding: ".2rem .6rem", border: "1px solid", borderRadius: "2px", cursor: "pointer", fontFamily: "inherit", transition: "all .15s",
                            background: state === false  ? "#fff8f8" : "none",
                            borderColor: state === false ? "#b91c1c" : "#e0dbd3",
                            color: state === false       ? "#b91c1c" : "#aaa" }}>Cancel</button>
                        <span style={{ fontSize: "12px", color: "#1a1a1a", flex: 1 }}>{s.name}</span>
                      </div>
                      <span className="sub-worth-cost">${mo.toFixed(2)}/mo</span>
                    </div>
                  )
                })}
              </div>

              {cancelCount > 0 && (
                <>
                  <p className="sub-worth-saving">
                    Cancelling {cancelCount} subscription{cancelCount !== 1 ? "s" : ""} saves{" "}
                    <strong style={{ fontWeight: 500 }}>${Math.round(cancelAnnual).toLocaleString("en-US")}/year</strong>.
                  </p>
                  <div className="sub-invest-section">
                    <p className="sub-invest-title">What if you invested those savings instead?</p>
                    <p className="sub-invest-subtitle">${cancelMonthly.toFixed(2)}/month invested at a compound annual return of:</p>
                    <div className="sub-invest-rate-row">
                      <span className="sub-invest-rate-label">Annual return</span>
                      <input className="sub-invest-rate-input" type="number" min="0" max="30" step="0.5"
                        value={returnRate} onChange={e => setReturnRate(e.target.value)} />
                      <span style={{ fontSize: "12px", color: "#555" }}>%</span>
                      <span style={{ fontSize: "11px", color: "#0369a1", marginLeft: ".5rem", opacity: .7 }}>
                        (historical stock market avg ~7% after inflation)
                      </span>
                    </div>
                    <div className="sub-invest-grid">
                      <div className="sub-invest-cell">
                        <p className="sub-invest-cell-label">After 5 years</p>
                        <p className="sub-invest-cell-val">{fmtK(inv5)}</p>
                      </div>
                      <div className="sub-invest-cell">
                        <p className="sub-invest-cell-label">After 10 years</p>
                        <p className="sub-invest-cell-val">{fmtK(inv10)}</p>
                      </div>
                      <div className="sub-invest-cell">
                        <p className="sub-invest-cell-label">After 20 years</p>
                        <p className="sub-invest-cell-val">{fmtK(inv20)}</p>
                      </div>
                    </div>
                    <p className="sub-invest-note">
                      Total contributed over 20 years: ${Math.round(cancelAnnual * 20).toLocaleString("en-US")} &middot;
                      Investment growth adds: {fmtK(inv20 - cancelAnnual * 20)} &middot;
                      Assumes monthly contributions and compound growth. Does not account for taxes or fees.
                    </p>
                  </div>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </>
  )
}
