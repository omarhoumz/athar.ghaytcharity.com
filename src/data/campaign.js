import { daysUntil } from '../utils/dates'

// Update as donations come in. Dates are calendar days (YYYY-MM-DD) in Morocco.
export const campaign = {
  raised: 90_000,
  goal: 145_000,
  updated: '2026-11-29',
  deadline: '2026-12-25',
}

// After the deadline (in Morocco). The prerendered description, share text and
// link-preview image use it at build time; .github/workflows/rebuild-after-
// deadline.yml redeploys the day after so they switch.
export const hasEnded = (now = new Date()) =>
  daysUntil(campaign.deadline, now) < 0

// Cost of the new well, from the association (2026-12-01).
export const well = {
  depthMeters: 260,
  pricePerMeter: 350,
  pump: [5_000, 7_000],
  pipesAndEquipment: 20_000,
}

export const drillingCost = well.depthMeters * well.pricePerMeter
