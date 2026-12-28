"use client"

import { useState } from "react"

function fmt(n) { return "$" + Math.round(n).toLocaleString("en-US") }
function fmtDec(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }

export default function FreelanceRateCalculator() {
  // Income goal
  const [targetIncome,   setTargetIncome]   = useState("80000")
  const [currentSalary,  setCurrentSalary]  = useState("60000")

  // Business expenses
  const [software,       setSoftware]       = useState("200")
  const [marketing,      setMarketing]      = useState("100")
  const [equipment,      setEquipment]      = useState("100")
  const [professional,   setProfessional]   = useState("100")
  const [otherExpenses,  setOtherExpenses]  = useState("100")

  // Time
  const [weeksPerYear,   setWeeksPerYear]   = useState(48)
  const [hoursPerWeek,   setHoursPerWeek]   = useState(30)
  const [unpaidPct,      setUnpaidPct]      = useState(30)

  // Tax / benefits
  const [taxRate,        setTaxRate]        = useState("28")
  const [benefits,       setBenefits]       = useState("500")

  const target    = parseFloat(targetIncome)  || 0
  const salary    = parseFloat(currentSalary) || 0
  const taxPct    = parseFloat(taxRate)       || 0
  const benefitsMo = parseFloat(benefits)    || 0

  const monthlyExpenses = [software, marketing, equipment, professional, otherExpenses]
    .reduce((s, v) => s + (parseFloat(v) || 0), 0)
  const annualExpenses  = monthlyExpenses * 12
  const annualBenefits  = benefitsMo * 12

  // Billable hours
  const totalHours    = weeksPerYear * hoursPerWeek
  const billableHours = Math.round(totalHours * (1 - unpaidPct / 100))
  const unbillableHours = totalHours - billableHours

  // Profit needed so that take-home and benefits survive both taxes
  const seRate        = 0.153 * 0.9235
  const keepShare     = Math.max(1 - seRate - taxPct / 100, 0.2)
  const profitNeeded  = (target + annualBenefits) / keepShare
  const seAdjustment  = profitNeeded * seRate
  const incomeTax     = profitNeeded * (1 - keepShare) - seAdjustment
  const grossWithSE   = profitNeeded + annualExpenses

  // Minimum hourly rate
  const minRate = billableHours > 0 ? grossWithSE / billableHours : 0

  // Recommended rate (adds 20% buffer for gaps, scope creep, slow payers)
  const recommendedRate = minRate * 1.20

  // What current salary really costs the employer (benefits + taxes)
  const employerCost = salary * 1.25 + annualBenefits

  // Annual income at recommended rate
  const annualAtRate = recommendedRate * billableHours
  const takeHome     = (annualAtRate - annualExpenses) * keepShare - annualBenefits

  // Equivalent salary comparison
  const equivalentSalary = annualAtRate - annualExpenses - annualBenefits

  return (
    <div className="fr-card">
      {/* INCOME GOAL */}
      <p className="fr-section-title" style={{ marginBottom: ".5rem" }}>Income goal</p>
      <div className="fr-field-row" style={{ marginBottom: "1.5rem" }}>
        <div>
          <label className="fr-field-label" htmlFor="target">Target annual take-home income</label>
          <div className="fr-input-wrap">
            <span className="fr-prefix">$</span>
            <input id="target" className="fr-input" type="number" min="0" placeholder="80000"
              value={targetIncome} onChange={e => setTargetIncome(e.target.value)} />
          </div>
          <p className="fr-field-hint">What you want to actually keep after expenses and taxes</p>
        </div>
        <div>
          <label className="fr-field-label" htmlFor="salary">Current or comparison salary</label>
          <div className="fr-input-wrap">
            <span className="fr-prefix">$</span>
            <input id="salary" className="fr-input" type="number" min="0" placeholder="60000"
              value={currentSalary} onChange={e => setCurrentSalary(e.target.value)} />
          </div>
          <p className="fr-field-hint">Used to compare freelance vs employment value</p>
        </div>
      </div>

      {/* TIME */}
      <p className="fr-section-title" style={{ marginBottom: ".5rem", fontSize: "1rem" }}>Billable time</p>
      <div className="fr-range-row">
        <div className="fr-range-header">
          <label className="fr-range-label">Weeks worked per year</label>
          <span className="fr-range-val">{weeksPerYear} weeks</span>
        </div>
        <input type="range" min="20" max="52" step="1" className="fr-range"
          value={weeksPerYear} onChange={e => setWeeksPerYear(Number(e.target.value))} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#aaa", marginTop: ".2rem" }}>
          <span>20</span><span>30</span><span>40</span><span>52</span>
        </div>
      </div>

      <div className="fr-range-row">
        <div className="fr-range-header">
          <label className="fr-range-label">Hours worked per week</label>
          <span className="fr-range-val">{hoursPerWeek} hrs</span>
        </div>
        <input type="range" min="10" max="60" step="1" className="fr-range"
          value={hoursPerWeek} onChange={e => setHoursPerWeek(Number(e.target.value))} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#aaa", marginTop: ".2rem" }}>
          <span>10</span><span>20</span><span>30</span><span>40</span><span>50</span><span>60</span>
        </div>
      </div>

      <div className="fr-range-row" style={{ marginBottom: "1.5rem" }}>
        <div className="fr-range-header">
          <label className="fr-range-label">Non-billable time (admin, marketing, proposals)</label>
          <span className="fr-range-val">{unpaidPct}%</span>
        </div>
        <input type="range" min="10" max="60" step="5" className="fr-range"
          value={unpaidPct} onChange={e => setUnpaidPct(Number(e.target.value))} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#aaa", marginTop: ".2rem" }}>
          <span>10%</span><span>20%</span><span>30%</span><span>40%</span><span>50%</span><span>60%</span>
        </div>
        <p style={{ fontSize: "11px", color: "#aaa", marginTop: ".4rem" }}>
          New freelancers: 40–50% · Established with steady clients: 20–30%
        </p>
      </div>

      {/* EXPENSES */}
      <p className="fr-section-title" style={{ marginBottom: ".5rem", fontSize: "1rem" }}>Monthly business expenses</p>
      <div className="fr-field-row-3" style={{ marginBottom: "1.5rem" }}>
        <div>
          <label className="fr-field-label" htmlFor="sw">Software &amp; tools</label>
          <div className="fr-input-wrap">
            <span className="fr-prefix">$</span>
            <input id="sw" className="fr-input" type="number" min="0" placeholder="200"
              value={software} onChange={e => setSoftware(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="fr-field-label" htmlFor="mkt">Marketing</label>
          <div className="fr-input-wrap">
            <span className="fr-prefix">$</span>
            <input id="mkt" className="fr-input" type="number" min="0" placeholder="100"
              value={marketing} onChange={e => setMarketing(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="fr-field-label" htmlFor="eq">Equipment / depreciation</label>
          <div className="fr-input-wrap">
            <span className="fr-prefix">$</span>
            <input id="eq" className="fr-input" type="number" min="0" placeholder="100"
              value={equipment} onChange={e => setEquipment(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="fr-field-label" htmlFor="pro">Professional fees</label>
          <div className="fr-input-wrap">
            <span className="fr-prefix">$</span>
            <input id="pro" className="fr-input" type="number" min="0" placeholder="100"
              value={professional} onChange={e => setProfessional(e.target.value)} />
          </div>
          <p className="fr-field-hint">Accountant, lawyer, insurance</p>
        </div>
        <div>
          <label className="fr-field-label" htmlFor="oth">Other expenses</label>
          <div className="fr-input-wrap">
            <span className="fr-prefix">$</span>
            <input id="oth" className="fr-input" type="number" min="0" placeholder="100"
              value={otherExpenses} onChange={e => setOtherExpenses(e.target.value)} />
          </div>
        </div>
      </div>

      {/* TAX + BENEFITS */}
      <p className="fr-section-title" style={{ marginBottom: ".5rem", fontSize: "1rem" }}>Tax &amp; benefits</p>
      <div className="fr-field-row" style={{ marginBottom: "1.5rem" }}>
        <div>
          <label className="fr-field-label" htmlFor="tax">Estimated tax rate</label>
          <div className="fr-input-wrap">
            <input id="tax" className="fr-input no-prefix" type="number" min="0" max="60" placeholder="28"
              value={taxRate} onChange={e => setTaxRate(e.target.value)} />
            <span className="fr-suffix">%</span>
          </div>
          <p className="fr-field-hint">Federal + state income tax. Self-employment tax is added automatically.</p>
        </div>
        <div>
          <label className="fr-field-label" htmlFor="ben">Benefits to replace /mo</label>
          <div className="fr-input-wrap">
            <span className="fr-prefix">$</span>
            <input id="ben" className="fr-input" type="number" min="0" placeholder="500"
              value={benefits} onChange={e => setBenefits(e.target.value)} />
          </div>
          <p className="fr-field-hint">Health insurance, retirement contributions you now fund yourself</p>
        </div>
      </div>

      {/* RESULTS */}
      {target > 0 && billableHours > 0 && (
        <>
          <div className="fr-result-hero">
            <p className="fr-result-eyebrow">Recommended hourly rate</p>
            <p className="fr-result-val">{fmtDec(recommendedRate)}<span style={{ fontSize: "1.5rem", opacity: .6 }}>/hr</span></p>
            <p className="fr-result-sub">
              Minimum viable rate: {fmtDec(minRate)}/hr · Includes 20% buffer for gaps and scope creep
            </p>
          </div>

          <div className="fr-result-grid">
            <div className="fr-result-cell">
              <p className="fr-result-cell-label">Billable hours/year</p>
              <p className="fr-result-cell-val purple">{billableHours.toLocaleString()}</p>
            </div>
            <div className="fr-result-cell">
              <p className="fr-result-cell-label">Annual gross needed</p>
              <p className="fr-result-cell-val amber">{fmt(grossWithSE)}</p>
            </div>
            <div className="fr-result-cell">
              <p className="fr-result-cell-label">Est. take-home at this rate</p>
              <p className="fr-result-cell-val green">{fmt(takeHome)}</p>
            </div>
          </div>

          <div className="fr-breakdown">
            <p className="fr-breakdown-title">How your rate is built</p>
            <div className="fr-breakdown-rows">
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Target take-home income</span>
                <span className="fr-breakdown-row-val">{fmt(target)}</span>
              </div>
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Annual business expenses</span>
                <span className="fr-breakdown-row-val">{fmt(annualExpenses)}</span>
              </div>
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Benefits replacement</span>
                <span className="fr-breakdown-row-val">{fmt(annualBenefits)}</span>
              </div>
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Self-employment tax (15.3%)</span>
                <span className="fr-breakdown-row-val neg">{fmt(seAdjustment)}</span>
              </div>
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Income tax ({taxPct}%)</span>
                <span className="fr-breakdown-row-val neg">{fmt(incomeTax)}</span>
              </div>
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Total gross required</span>
                <span className="fr-breakdown-row-val">{fmt(grossWithSE)}</span>
              </div>
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Billable hours</span>
                <span className="fr-breakdown-row-val">{billableHours} hrs</span>
              </div>
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Minimum viable rate</span>
                <span className="fr-breakdown-row-val">{fmtDec(minRate)}/hr</span>
              </div>
              <div className="fr-breakdown-row">
                <span className="fr-breakdown-row-label">Recommended rate (+20% buffer)</span>
                <span className="fr-breakdown-row-val result">{fmtDec(recommendedRate)}/hr</span>
              </div>
            </div>
          </div>

          <div className="fr-sanity-section">
            <p className="fr-sanity-title">Freelance vs employment comparison</p>
            <div className="fr-sanity-grid">
              <div className="fr-sanity-cell">
                <p className="fr-sanity-label">Your {fmt(salary)} salary costs your employer approximately</p>
                <p className="fr-sanity-val">{fmt(employerCost)}</p>
                <p className="fr-sanity-sub">Including payroll taxes, benefits, overhead</p>
              </div>
              <div className="fr-sanity-cell">
                <p className="fr-sanity-label">At your recommended rate, your equivalent employment value is</p>
                <p className="fr-sanity-val">{fmt(equivalentSalary)}</p>
                <p className="fr-sanity-sub">Before personal taxes, after business expenses and benefits</p>
              </div>
            </div>
            {recommendedRate < (salary / 2000) && (
              <div className="fr-warn" style={{ marginTop: ".75rem", marginBottom: 0 }}>
                Your recommended freelance rate of {fmtDec(recommendedRate)}/hr is below what your current salary implies ({fmtDec(salary / 2000)}/hr). Review your billable hour estimate or income target — you may be underpricing.
              </div>
            )}
          </div>

          {unpaidPct >= 40 && (
            <div className="fr-warn">
              With {unpaidPct}% non-billable time, you only have {billableHours} billable hours per year. As you build your client base, reducing admin time to 20–30% will significantly increase your effective earnings without raising your rate.
            </div>
          )}
        </>
      )}
    </div>
  )
}