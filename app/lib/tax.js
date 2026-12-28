// Federal figures: IRS Rev. Proc. 2025-32 (2026) and Rev. Proc. 2026-35 (2027).
export const TAX = {
  2026: {
    single: { std: 16100, brackets: [12400, 50400, 105700, 201775, 256225, 640600], ltcg: [49450, 545500], niit: 200000 },
    joint:  { std: 32200, brackets: [24800, 100800, 211400, 403550, 512450, 768700], ltcg: [98900, 613700], niit: 250000 },
    ssBase: 184500,
  },
  2027: {
    single: { std: 16600, brackets: [12800, 52025, 109125, 208325, 264550, 661375], ltcg: [51050, 563200], niit: 200000 },
    joint:  { std: 33200, brackets: [25600, 104050, 218250, 416650, 529100, 793650], ltcg: [102100, 633600], niit: 250000 },
    ssBase: 192300,
  },
}
export const RATES = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37]

export function ordinaryTax(taxable, year, status) {
  const tops = [...TAX[year][status].brackets, Infinity]
  let tax = 0, floor = 0
  for (let i = 0; i < tops.length && taxable > floor; i++) {
    tax += (Math.min(taxable, tops[i]) - floor) * RATES[i]
    floor = tops[i]
  }
  return tax
}

// Long-term gain stacked on top of other taxable income
export function longTermTax(income, gain, year, status) {
  const [zeroTop, midTop] = TAX[year][status].ltcg
  const top = income + gain
  const at15 = Math.max(0, Math.min(top, midTop) - Math.max(income, zeroTop))
  const at20 = Math.max(0, top - Math.max(income, midTop))
  return at15 * 0.15 + at20 * 0.20
}
