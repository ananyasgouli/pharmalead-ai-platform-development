import type { Lead, SalesRep } from './types'

export interface RepMatch {
  rep: SalesRep
  score: number
  eligible: boolean
  activeLeads: number
  reasons: string[]
  concerns: string[]
}

export function activeLeadCount(repId: string, leads: Lead[]) {
  return leads.filter((l) => l.assignedRepId === repId && l.status !== 'Closed').length
}

export function matchRep(lead: Lead, rep: SalesRep, leads: Lead[]): RepMatch {
  const reasons: string[] = []
  const concerns: string[] = []
  let score = 0

  if (rep.city === lead.city) {
    score += 35
    reasons.push(`Based in ${lead.city}`)
  } else if (rep.territory.includes(lead.city)) {
    score += 30
    reasons.push(`Territory covers ${lead.city}`)
  } else if (rep.state === lead.state) {
    score += 15
    reasons.push(`Works in ${lead.state} but ${lead.city} is outside the core territory`)
  } else {
    concerns.push(`Does not cover ${lead.city}, ${lead.state}`)
  }

  if (rep.products.includes(lead.productInterest)) {
    score += 30
    reasons.push(`Specialises in ${lead.productInterest}`)
  } else {
    concerns.push(`No ${lead.productInterest} specialisation`)
  }

  if (rep.segments.includes(lead.hospitalType)) {
    score += 15
    reasons.push(`Experienced with ${lead.hospitalType} customers`)
  }

  const active = activeLeadCount(rep.id, leads)
  const load = Math.min(1, active / rep.capacity)
  score += Math.round(20 * (1 - load))
  if (load >= 0.85) concerns.push(`High workload (${active}/${rep.capacity} active leads)`)
  else reasons.push(`Capacity available (${active}/${rep.capacity} active leads)`)

  let eligible = true
  if (rep.availability === 'On Leave') {
    eligible = false
    concerns.push('Currently on leave')
  } else if (rep.availability === 'Busy') {
    score -= 10
    concerns.push('Marked as busy this week')
  }

  return { rep, score: eligible ? Math.max(0, score) : 0, eligible, activeLeads: active, reasons, concerns }
}

export function rankReps(lead: Lead, reps: SalesRep[], leads: Lead[]): RepMatch[] {
  return reps
    .map((r) => matchRep(lead, r, leads))
    .sort((a, b) => Number(b.eligible) - Number(a.eligible) || b.score - a.score)
}
