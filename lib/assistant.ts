import { findIntentSignals, type LeadScore } from './scoring'
import type { Lead, ProductInterest } from './types'

const TALKING_POINTS: Record<ProductInterest, string[]> = {
  'Oncology Diagnostics': ['Validated IHC and molecular panels with fast turnaround', 'On-site training for pathology staff', 'Bundled reagent supply contracts'],
  'Cardiology Therapeutics': ['Guideline-aligned portfolio for ACS and heart failure', 'Cold-chain assured distribution', 'Clinical education sessions for cardiology teams'],
  'Diabetes Care': ['Complete range from oral agents to insulin devices', 'Patient adherence and education programmes', 'Flexible monthly supply schedules'],
  'Critical Care & Antibiotics': ['Reserve and broad-spectrum antibiotics with stewardship support', 'Emergency 24-hour replenishment', 'ICU protocol consultation'],
  'Vaccines & Immunology': ['WHO-prequalified vaccines with temperature monitoring', 'Support for immunisation camps', 'Batch traceability documentation'],
  'Respiratory Care': ['Inhalers, nebulisation and ventilator consumables', 'Seasonal demand planning', 'Device technique training'],
  Neurology: ['Anti-epileptic and neuro-critical portfolio', 'Specialist medical liaison access', 'Patient support programmes'],
  'General Medicines': ['Broad formulary coverage at competitive rates', 'Consolidated invoicing', 'Reliable monthly replenishment'],
}

export function buildAssistantBrief(lead: Lead, score: LeadScore, repName: string) {
  const firstName = lead.contactPerson.replace(/^(Dr\.?|Mr\.?|Ms\.?|Mrs\.?)\s+/i, '').split(' ')[0]
  const salutation = lead.contactPerson.startsWith('Dr') ? `Dr. ${lead.contactPerson.split(' ').slice(-1)[0]}` : firstName
  const signals = findIntentSignals(lead)
  const points = TALKING_POINTS[lead.productInterest]

  const summary = `${lead.hospitalName} (${lead.hospitalType}, ${lead.city}) is enquiring about ${lead.productInterest} for its ${lead.department} department. Prototype score ${score.total}/100 — ${score.priority} priority.${signals.length ? ` Buying signals detected: ${signals.join(', ')}.` : ''}`

  const questions = [
    `What volumes does the ${lead.department} department consume each month today?`,
    'Who else is involved in the purchase decision (procurement, pharmacy committee, finance)?',
    'Is there an active tender or a budget cycle we should align with?',
    'Which supplier do you currently use, and what would you like to improve?',
    !lead.expectedQuantity ? 'Could you share an expected quantity so we can prepare accurate pricing?' : 'Would a phased supply schedule work for the quantity you mentioned?',
  ]

  const email = `Subject: ${lead.productInterest} — next steps for ${lead.hospitalName} (${lead.reference})

Dear ${salutation},

Thank you for your inquiry regarding ${lead.productInterest.toLowerCase()} for ${lead.hospitalName}. I'm ${repName}, and I'll be your point of contact.

Based on your requirements, I'd like to share how we can help:
${points.map((p) => `• ${p}`).join('\n')}

Could we schedule a 20-minute call this week to understand your ${lead.department.toLowerCase()} team's needs in more detail${lead.expectedQuantity ? ` and discuss pricing for around ${lead.expectedQuantity.toLocaleString('en-IN')} units` : ''}?

Warm regards,
${repName}
PharmaLead AI`

  const call = `Opening: "Good morning ${salutation}, this is ${repName} from PharmaLead, following up on your ${lead.productInterest} inquiry, reference ${lead.reference}. Is this a good time for five minutes?"

Context: Confirm their requirement — "${lead.requirements.slice(0, 140)}${lead.requirements.length > 140 ? '…' : ''}"

Value: ${points[0]}. ${points[1]}.

Close: Offer a product demo or sample kit and agree on a follow-up date.`

  return { summary, questions, email, call, points, nextAction: score.nextAction }
}
