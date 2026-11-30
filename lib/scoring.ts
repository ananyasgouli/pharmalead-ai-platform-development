import { TIER_1_CITIES } from './constants'
import type { HospitalType, Lead, Priority, ProductInterest } from './types'

/**
 * PROTOTYPE RULE-BASED SCORING.
 * This is a transparent, configurable rule set — not a trained or validated predictive model.
 * Every point awarded can be traced back to a rule below.
 */

export interface ScoreFactor {
  key: string
  label: string
  points: number
  max: number
  detail: string
}

export interface LeadScore {
  total: number
  priority: Priority
  factors: ScoreFactor[]
  strengths: string[]
  gaps: string[]
  nextAction: string
}

const HOSPITAL_TYPE_POINTS: Record<HospitalType, number> = {
  'Multispecialty Hospital': 15,
  'Specialty Hospital': 13,
  'General Hospital': 11,
  'Diagnostic Laboratory': 10,
  Clinic: 7,
  Pharmacy: 6,
}

const PRODUCT_POINTS: Record<ProductInterest, number> = {
  'Oncology Diagnostics': 10,
  'Cardiology Therapeutics': 10,
  'Critical Care & Antibiotics': 9,
  'Diabetes Care': 8,
  'Vaccines & Immunology': 8,
  Neurology: 8,
  'Respiratory Care': 7,
  'General Medicines': 5,
}

export const RELEVANT_DEPARTMENTS: Record<ProductInterest, string[]> = {
  'Oncology Diagnostics': ['Oncology', 'Pathology / Laboratory'],
  'Cardiology Therapeutics': ['Cardiology', 'Critical Care / ICU'],
  'Diabetes Care': ['Endocrinology', 'General Medicine'],
  'Critical Care & Antibiotics': ['Critical Care / ICU', 'General Medicine'],
  'Vaccines & Immunology': ['Paediatrics', 'General Medicine'],
  'Respiratory Care': ['Pulmonology', 'Critical Care / ICU'],
  Neurology: ['Neurology'],
  'General Medicines': ['General Medicine', 'Pharmacy', 'Procurement'],
}

export const INTENT_KEYWORDS = [
  'urgent',
  'immediate',
  'tender',
  'purchase order',
  'budget approved',
  'bulk',
  'annual contract',
  'rate contract',
  'procure',
  'quarterly supply',
  'expansion',
  'new unit',
]

export const SCORING_RULES = [
  { label: 'Hospital type', max: 15, rule: 'Multispecialty 15 · Specialty 13 · General 11 · Diagnostic Lab 10 · Clinic 7 · Pharmacy 6' },
  { label: 'Product interest', max: 15, rule: 'Strategic product weight (5–10) + 5 when the department is relevant to the product' },
  { label: 'Location', max: 10, rule: 'Tier-1 metro 10 · other configured cities 7' },
  { label: 'Inquiry requirements', max: 15, rule: 'Clarity of the written requirement (length and detail)' },
  { label: 'Business potential', max: 15, rule: 'Expected quantity: 1000+ 15 · 500+ 12 · 100+ 9 · any 6 · not stated 4' },
  { label: 'Engagement', max: 10, rule: '2.5 points per recorded interaction, capped at 10' },
  { label: 'Purchase intent', max: 20, rule: '5 points per intent signal (e.g. “tender”, “budget approved”, “urgent”), capped at 20' },
]

export function priorityFromScore(score: number): Priority {
  if (score >= 75) return 'High'
  if (score >= 50) return 'Medium'
  return 'Low'
}

export function findIntentSignals(lead: Pick<Lead, 'requirements' | 'additionalInfo'>) {
  const text = `${lead.requirements} ${lead.additionalInfo ?? ''}`.toLowerCase()
  return INTENT_KEYWORDS.filter((k) => text.includes(k))
}

export function scoreLead(lead: Lead): LeadScore {
  const factors: ScoreFactor[] = []

  const typePts = HOSPITAL_TYPE_POINTS[lead.hospitalType]
  factors.push({
    key: 'type',
    label: 'Hospital type',
    points: typePts,
    max: 15,
    detail: `${lead.hospitalType} segment`,
  })

  const relevant = RELEVANT_DEPARTMENTS[lead.productInterest].includes(lead.department)
  const productPts = PRODUCT_POINTS[lead.productInterest] + (relevant ? 5 : 0)
  factors.push({
    key: 'product',
    label: 'Product interest',
    points: productPts,
    max: 15,
    detail: relevant
      ? `${lead.productInterest} with a relevant ${lead.department} department`
      : `${lead.productInterest}; department (${lead.department}) is not a primary match`,
  })

  const tier1 = TIER_1_CITIES.includes(lead.city)
  factors.push({
    key: 'location',
    label: 'Location',
    points: tier1 ? 10 : 7,
    max: 10,
    detail: tier1 ? `${lead.city} is a tier-1 metro market` : `${lead.city} is a growth market`,
  })

  const len = lead.requirements.trim().length
  const reqPts = len >= 120 ? 15 : len >= 60 ? 10 : len >= 20 ? 5 : 2
  factors.push({
    key: 'requirements',
    label: 'Inquiry requirements',
    points: reqPts,
    max: 15,
    detail: reqPts >= 15 ? 'Clear and detailed requirements' : reqPts >= 10 ? 'Reasonably described requirements' : 'Requirements are brief or vague',
  })

  const q = lead.expectedQuantity
  const potentialPts = q == null ? 4 : q >= 1000 ? 15 : q >= 500 ? 12 : q >= 100 ? 9 : 6
  factors.push({
    key: 'potential',
    label: 'Business potential',
    points: potentialPts,
    max: 15,
    detail: q == null ? 'Expected quantity not stated' : `Expected quantity of ${q.toLocaleString('en-IN')} units`,
  })

  const engagementPts = Math.min(10, Math.round(lead.engagement * 2.5))
  factors.push({
    key: 'engagement',
    label: 'Engagement',
    points: engagementPts,
    max: 10,
    detail: `${lead.engagement} recorded interaction${lead.engagement === 1 ? '' : 's'}`,
  })

  const signals = findIntentSignals(lead)
  const intentPts = Math.min(20, signals.length * 5)
  factors.push({
    key: 'intent',
    label: 'Purchase intent',
    points: intentPts,
    max: 20,
    detail: signals.length ? `Signals found: ${signals.map((s) => `“${s}”`).join(', ')}` : 'No explicit purchase signals in the inquiry',
  })

  const total = factors.reduce((sum, f) => sum + f.points, 0)
  const priority = priorityFromScore(total)

  const strengths = factors.filter((f) => f.points / f.max >= 0.7).map((f) => f.detail)
  const gaps = factors.filter((f) => f.points / f.max < 0.5).map((f) => f.detail)

  const nextAction =
    priority === 'High'
      ? 'Assign to a specialised representative today and schedule a call within 24 hours.'
      : priority === 'Medium'
        ? 'Assign within 2 business days and send product information with a meeting request.'
        : 'Add to a nurture sequence and request clearer requirements and expected volumes.'

  return { total, priority, factors, strengths, gaps, nextAction }
}
