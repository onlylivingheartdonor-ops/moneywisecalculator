"use client"

import { useState } from "react"

function fmt(num) { 
  return "$" + Math.round(num).toLocaleString("en-US") 
}

export default function RentVsBuyCalculator() {
  const [rent, setRent] = useState("")
  const [homePrice, setHomePrice] = useState("")
  const [downPayment, setDownPayment] = useState("")
  const [interestRate, setInterestRate] = useState("")
  const [loanTerm, setLoanTerm] = useState("30")
  const [years, setYears] = useState("")
  const [results, setResults] = useState(null)

  const calculate = () => {
    const monthlyRent = parseFloat(rent)
    const price = parseFloat(homePrice)
    const down = parseFloat(downPayment) || 0
    const rate = (parseFloat(interestRate) || 0) / 100 / 12
    const termYears = parseFloat(loanTerm)
    const holdYears = parseFloat(years)
    
    if (!monthlyRent || !price || !rate || !termYears || !holdYears) return
    
    const loanAmount = price - down
    const months = termYears * 12
    const holdMonths = holdYears * 12
    
    // Monthly mortgage payment (standard amortization formula)
    const mortgagePayment = loanAmount * (rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1)
    
    // Assumptions (explained in content sections)
    const homeAppreciation = 0.03      // yearly home value increase
    const rentIncrease = 0.02          // yearly rent increase
    const investmentReturn = 0.07      // yearly return on invested money
    const sellingCosts = 0.06          // cost of selling, share of value
    const closingCosts = 0.03          // cost of buying, share of price
    const ownerCosts = 0.02            // tax, insurance and upkeep per year, share of value

    let homeValue = price
    let remainingLoan = loanAmount
    let currentRent = monthlyRent
    // Whoever pays less each month invests the difference
    let renterInvested = down + price * closingCosts
    let buyerInvested = 0

    for (let i = 0; i < holdMonths; i++) {
      let payment = 0
      if (i < months) {
        const interest = remainingLoan * rate
        remainingLoan -= mortgagePayment - interest
        payment = mortgagePayment
      }
      const owning = payment + homeValue * ownerCosts / 12
      renterInvested = renterInvested * (1 + investmentReturn / 12) + Math.max(0, owning - currentRent)
      buyerInvested = buyerInvested * (1 + investmentReturn / 12) + Math.max(0, currentRent - owning)
      if (i % 12 === 11) {
        homeValue *= 1 + homeAppreciation
        currentRent *= 1 + rentIncrease
      }
    }

    const buyingNetWorth = homeValue * (1 - sellingCosts) - Math.max(0, remainingLoan) + buyerInvested
    const rentingNetWorth = renterInvested
    const winner = buyingNetWorth > rentingNetWorth ? "Buying" : "Renting"
    const difference = Math.abs(buyingNetWorth - rentingNetWorth)
    
    setResults({ 
      buyingNetWorth: Math.round(buyingNetWorth), 
      rentingNetWorth: Math.round(rentingNetWorth), 
      winner, 
      difference,
      holdYears,
      mortgagePayment: Math.round(mortgagePayment)
    })
  }

  return (
    <div className="rbe-card">
      <div className="rbe-field-row">
        <div>
          <label className="rbe-field-label">Monthly rent</label>
          <div className="rbe-input-wrap">
            <span className="rbe-prefix">$</span>
            <input 
              className="rbe-input" 
              type="number" 
              placeholder="1,500" 
              value={rent} 
              onChange={e => setRent(e.target.value)} 
            />
          </div>
        </div>
        <div>
          <label className="rbe-field-label">Home price</label>
          <div className="rbe-input-wrap">
            <span className="rbe-prefix">$</span>
            <input 
              className="rbe-input" 
              type="number" 
              placeholder="300,000" 
              value={homePrice} 
              onChange={e => setHomePrice(e.target.value)} 
            />
          </div>
        </div>
      </div>

      <div className="rbe-field-row">
        <div>
          <label className="rbe-field-label">Down payment</label>
          <div className="rbe-input-wrap">
            <span className="rbe-prefix">$</span>
            <input 
              className="rbe-input" 
              type="number" 
              placeholder="60,000" 
              value={downPayment} 
              onChange={e => setDownPayment(e.target.value)} 
            />
          </div>
        </div>
        <div>
          <label className="rbe-field-label">Interest rate</label>
          <div className="rbe-input-wrap">
            <input 
              className="rbe-input" 
              type="number" 
              step="0.125" 
              placeholder="6.5" 
              value={interestRate} 
              onChange={e => setInterestRate(e.target.value)} 
            />
            <span style={{ position: "absolute", right: "0", top: ".4rem", fontSize: "1rem", color: "#aaa" }}>%</span>
          </div>
        </div>
      </div>

      <div className="rbe-field-row">
        <div>
          <label className="rbe-field-label">Loan term</label>
          <select className="rbe-select" value={loanTerm} onChange={e => setLoanTerm(e.target.value)}>
            <option value="15">15 years</option>
            <option value="30">30 years</option>
          </select>
        </div>
        <div>
          <label className="rbe-field-label">How many years will you stay?</label>
          <input 
            className="rbe-input" 
            type="number" 
            placeholder="5" 
            value={years} 
            onChange={e => setYears(e.target.value)} 
          />
        </div>
      </div>

      <button className="rbe-calc-btn" onClick={calculate}>
        Compare rent vs buy →
      </button>

      {results && (
        <div className="rbe-results">
          <div className="rbe-result-grid">
            <div className="rbe-result-cell">
              <p className="rbe-result-label">If you buy</p>
              <p className={`rbe-result-val ${results.winner === "Buying" ? "green" : ""}`}>
                {fmt(results.buyingNetWorth)}
              </p>
              <p className="rbe-result-sub" style={{ fontSize: "10px", color: "#888", marginTop: ".25rem" }}>
                Net after selling
              </p>
            </div>
            <div className="rbe-result-cell">
              <p className="rbe-result-label">If you rent</p>
              <p className={`rbe-result-val ${results.winner === "Renting" ? "green" : ""}`}>
                {fmt(results.rentingNetWorth)}
              </p>
              <p className="rbe-result-sub" style={{ fontSize: "10px", color: "#888", marginTop: ".25rem" }}>
                Upfront cash + savings invested
              </p>
            </div>
          </div>
          
          <div style={{ marginTop: "1rem", padding: "1rem", background: "#f5f3ef", borderRadius: "4px" }}>
            <p style={{ fontSize: "13px", color: "#444", lineHeight: "1.6" }}>
              <strong>Winner:</strong> {results.winner} by {fmt(results.difference)} over {results.holdYears} years
            </p>
            <p style={{ fontSize: "11px", color: "#888", marginTop: ".5rem" }}>
              Mortgage payment: {fmt(results.mortgagePayment)}/month · Assumes 3% home appreciation, 2% rent increases, 7% investment returns, 3% closing costs, 6% selling costs, and 2% a year for tax, insurance and upkeep
            </p>
          </div>
        </div>
      )}
    </div>
  )
}