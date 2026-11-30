import { daysBetween } from './format'
import type { Employee, EmployeeRole, Lead, Opportunity } from './types'

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

/** Leads that share hospital (by name or email) and product with another lead. */
export function findDuplicateIds(leads: Lead[]): Set<string> {
  const groups = new Map<string, string[]>()
  for (const l of leads) {
    for (const key of [`${normalize(l.hospitalName)}|${l.productInterest}`, `${l.email.toLowerCase()}|${l.productInterest}`]) {
      groups.set(key, [...(groups.get(key) ?? []), l.id])
    }
  }
  const dupes = new Set<string>()
  for (const ids of groups.values()) {
    const unique = Array.from(new Set(ids))
    if (unique.length > 1) unique.forEach((id) => dupes.add(id))
  }
  return dupes
}

export function leadsForEmployee(employee: Employee | null, leads: Lead[]) {
  if (!employee) return []
  if (employee.role === 'Sales Representative') return leads.filter((l) => l.assignedRepId === employee.repId)
  return leads
}

export function opportunitiesForEmployee(employee: Employee | null, opps: Opportunity[]) {
  if (!employee) return []
  if (employee.role === 'Sales Representative') return opps.filter((o) => o.repId === employee.repId)
  return opps
}

export type OpportunityHealth = 'On Track' | 'Follow-up Due' | 'Overdue' | 'Stalled' | 'Won' | 'Lost'

export function opportunityHealth(o: Opportunity, now = new Date()): OpportunityHealth {
  if (o.stage === 'Converted') return 'Won'
  if (o.stage === 'Lost') return 'Lost'
  const reference = o.lastContact ?? o.createdAt
  if (daysBetween(reference, now) > 21) return 'Stalled'
  if (o.nextFollowUp) {
    const diff = daysBetween(o.nextFollowUp, now)
    if (diff > 0) return 'Overdue'
    if (diff >= -2) return 'Follow-up Due'
  }
  return 'On Track'
}

export type CompanyPage =
  | 'dashboard'
  | 'leads'
  | 'qualification'
  | 'assignment'
  | 'assistant'
  | 'opportunities'
  | 'analytics'
  | 'notifications'
  | 'team'

const ACCESS: Record<EmployeeRole, CompanyPage[]> = {
  Administrator: ['dashboard', 'leads', 'qualification', 'assignment', 'assistant', 'opportunities', 'analytics', 'notifications', 'team'],
  'Sales Manager': ['dashboard', 'leads', 'qualification', 'assignment', 'assistant', 'opportunities', 'analytics', 'notifications'],
  'Sales Representative': ['dashboard', 'leads', 'assistant', 'opportunities', 'notifications'],
}

export function canAccess(role: EmployeeRole, page: CompanyPage) {
  return ACCESS[role].includes(page)
}

export function canManageLeads(role: EmployeeRole) {
  return role !== 'Sales Representative'
}
